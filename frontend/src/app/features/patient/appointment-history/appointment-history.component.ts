import { CommonModule, Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { combineLatest, forkJoin, map, Observable, of, startWith, switchMap } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { CatalogService } from '../../../core/services/catalog.service';
import { AlertService } from '../../../core/services/alert.service';
import { EnrichedAppointment } from '../patient-dashboard/patient-dashboard.component';
import { Specialty } from '../../../shared/models/specialty.model';

@Component({
  selector: 'app-appointment-history',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './appointment-history.component.html',
  styleUrls: ['./appointment-history.component.css']
})
export class AppointmentHistoryComponent implements OnInit {

  filteredAppointments$!: Observable<EnrichedAppointment[]>;

  specialties$!: Observable<Specialty[]>;

  filterForm!: FormGroup;

  constructor(
    private authService: AuthService,
    private appointmentService: AppointmentService,
    private catalogService: CatalogService,
    private alertService: AlertService,
    private location: Location,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.filterForm = this.fb.group({
      specialty: [''],
      date: [''],
      status: ['']
    });

    this.specialties$ = this.catalogService.getSpecialties();

    const userDetails = this.authService.getUserDetails();
    if (userDetails && userDetails.userId) {
      const patientId = userDetails.userId;

      const allAppointments$ = this.appointmentService.getAppointmentsByPatientId(patientId).pipe(
        switchMap(appointments => {
          if (appointments.length === 0) return of([]);
          const enrichedObs = appointments.map(app =>
            forkJoin({
              doctor: this.catalogService.getDoctorById(app.doctorId),
              specialty: this.catalogService.getSpecialtyById(app.specialtyId)
            }).pipe(map(({ doctor, specialty }) => ({ appointment: app, doctor, specialty })))
          );
          return forkJoin(enrichedObs);
        })
      );

      this.filteredAppointments$ = combineLatest([
        allAppointments$,
        this.filterForm.valueChanges.pipe(startWith(this.filterForm.value))
      ]).pipe(
        map(([appointments, filterValues]) => {
          let filtered = [...appointments];

          if (filterValues.specialty) {
            filtered = filtered.filter(item => item.specialty.id === Number(filterValues.specialty));
          }
          if (filterValues.status) {
            filtered = filtered.filter(item => item.appointment.status === filterValues.status);
          }
          if (filterValues.date) {
            filtered = filtered.filter(item => item.appointment.date === filterValues.date);
          }

          return filtered;
        })
      );
    }
  }

  goBack(): void {
    this.location.back();
  }

  deleteAppointment(appointmentId: number): void {
    if (confirm('¿Estás seguro de que quieres eliminar esta cita del historial?')) {
      this.appointmentService.cancelAppointment(appointmentId).subscribe({
        next: () => {
          this.alertService.success('Cita eliminada del historial exitosamente.');
          // Recargar la página para actualizar la lista
          window.location.reload();
        },
        error: (err: any) => {
          console.error('Error al eliminar la cita:', err);
          this.alertService.error('Hubo un error al eliminar la cita del historial.');
        }
      });
    }
  }

  canDeleteAppointment(status: string): boolean {
    return status === 'CANCELADA' || status === 'COMPLETADA';
  }
}
