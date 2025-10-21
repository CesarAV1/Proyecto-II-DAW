import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { BehaviorSubject, forkJoin, map, Observable, of, switchMap } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { CatalogService } from '../../../core/services/catalog.service';
import { AlertService } from '../../../core/services/alert.service';
import { RouterLink } from '@angular/router';
import { Doctor } from '../../../shared/models/doctor.model';
import { Specialty } from '../../../shared/models/specialty.model';
import { Appointment } from '../../../shared/models/appointment.model';
import { ModalComponent } from '../../../shared/components/modal/modal.component';

export interface EnrichedAppointment {
  appointment: Appointment;
  doctor: Doctor;
  specialty: Specialty;
}

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, ModalComponent],
  templateUrl: './patient-dashboard.component.html',
  styleUrls: ['./patient-dashboard.component.css']
})
export class PatientDashboardComponent implements OnInit {
  enrichedAppointments$!: Observable<EnrichedAppointment[]>;
  private refreshAppointments$ = new BehaviorSubject<void>(undefined);

  isDetailsModalVisible = false;
  selectedAppointmentForModal: EnrichedAppointment | null = null;

  isCancelModalVisible = false;
  appointmentToCancelId: number | null = null;

  constructor(
    private authService: AuthService,
    private appointmentService: AppointmentService,
    private catalogService: CatalogService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    const userDetails = this.authService.getUserDetails();
    if (userDetails && userDetails.userId) {
      const patientId = userDetails.userId;
      this.enrichedAppointments$ = this.refreshAppointments$.pipe(
        switchMap(() => this.appointmentService.getAppointmentsByPatientId(patientId)),
        switchMap(appointments => {
          if (appointments.length === 0) return of([]);
          
          // Filtrar solo citas futuras y pendientes/confirmadas
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          
          const futureAppointments = appointments.filter(app => {
            const appointmentDate = new Date(app.date);
            const isFuture = appointmentDate >= today;
            const isActive = app.status === 'PENDIENTE' || app.status === 'CONFIRMADA';
            return isFuture && isActive;
          });
          
          // Ordenar por fecha y hora (más próximas primero)
          futureAppointments.sort((a, b) => {
            const dateA = new Date(`${a.date}T${a.time}`);
            const dateB = new Date(`${b.date}T${b.time}`);
            return dateA.getTime() - dateB.getTime();
          });
          
          if (futureAppointments.length === 0) return of([]);
          
          const enrichedObs = futureAppointments.map(app =>
            forkJoin({
              doctor: this.catalogService.getDoctorById(app.doctorId),
              specialty: this.catalogService.getSpecialtyById(app.specialtyId)
            }).pipe(map(({ doctor, specialty }) => ({ appointment: app, doctor, specialty })))
          );
          return forkJoin(enrichedObs);
        })
      );
    }
  }

  openDetailsModal(item: EnrichedAppointment): void {
    this.selectedAppointmentForModal = item;
    this.isDetailsModalVisible = true;
  }
  closeDetailsModal(): void {
    this.isDetailsModalVisible = false;
    this.selectedAppointmentForModal = null;
  }

  openCancelModal(appointmentId: number): void {
    this.appointmentToCancelId = appointmentId;
    this.isCancelModalVisible = true;
  }

  closeCancelModal(): void {
    this.isCancelModalVisible = false;
    this.appointmentToCancelId = null;
  }

  confirmCancellation(): void {
    if (!this.appointmentToCancelId) return;

    this.appointmentService.cancelAppointment(this.appointmentToCancelId).subscribe({
      next: () => {
        this.alertService.success('Cita cancelada exitosamente.');
        this.refreshAppointments$.next();
        this.closeCancelModal();
      },
      error: (err: any) => {
        console.error('Error al cancelar la cita:', err);
        this.alertService.error('Hubo un error al cancelar la cita.');
        this.closeCancelModal();
      }
    });
  }

  // Método para refrescar las citas (útil cuando se agende una nueva)
  refreshAppointments(): void {
    this.refreshAppointments$.next();
  }
}
