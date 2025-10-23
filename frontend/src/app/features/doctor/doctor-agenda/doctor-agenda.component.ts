import { Component, OnInit } from '@angular/core';
import { CommonModule, formatDate } from '@angular/common';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { BehaviorSubject, forkJoin, map, Observable, of, switchMap, tap } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { CatalogService } from '../../../core/services/catalog.service';
import { AlertService } from '../../../core/services/alert.service';
import { Appointment } from '../../../shared/models/appointment.model';
import { Doctor } from '../../../shared/models/doctor.model';
import { PatientInfo } from '../../../shared/models/patient-info.model';
import { ModalComponent } from '../../../shared/components/modal/modal.component';

export interface EnrichedDoctorAppointment {
  appointment: Appointment;
  patient: PatientInfo;
}

@Component({
  selector: 'app-doctor-agenda',
  standalone: true,
  imports: [ CommonModule, MatDatepickerModule, MatNativeDateModule, ModalComponent ],
  templateUrl: './doctor-agenda.component.html',
  styleUrls: ['./doctor-agenda.component.css']
})
export class DoctorAgendaComponent implements OnInit {
  
  selectedDate$ = new BehaviorSubject<Date>(new Date());
  enrichedAppointments$!: Observable<EnrichedDoctorAppointment[]>;
  doctor: Doctor | null = null;
  isDetailsModalVisible = false;
  selectedAppointmentForModal: EnrichedDoctorAppointment | null = null;
  
  private refreshAppointments$ = new BehaviorSubject<void>(undefined);

  constructor(
    private authService: AuthService,
    private appointmentService: AppointmentService,
    private catalogService: CatalogService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    const userDetails = this.authService.getUserDetails();
    if (userDetails && userDetails.sub) {
      
      const doctorProfile$ = this.catalogService.getDoctorByEmail(userDetails.sub).pipe(
        tap(doctor => this.doctor = doctor)
      );

      this.enrichedAppointments$ = this.refreshAppointments$.pipe(
        switchMap(() => doctorProfile$),
        switchMap(doctor => {
          if (!doctor) return of([]);
          return this.selectedDate$.pipe(
            switchMap(date => {
              const formattedDate = formatDate(date, 'yyyy-MM-dd', 'en-US');
              return this.appointmentService.getDoctorAppointmentsByDate(doctor.id, formattedDate);
            }),
            switchMap(appointments => {
              if (appointments.length === 0) return of([]);
              const patientRequests = appointments.map(app => 
                this.authService.getUserById(app.patientId).pipe(
                  map(patient => ({ appointment: app, patient: patient as PatientInfo }))
                )
              );
              return forkJoin(patientRequests);
            })
          );
        })
      );
    }
  }

  changeDay(amount: number): void {
    const currentDate = this.selectedDate$.value;
    const newDate = new Date(currentDate.getTime());
    newDate.setDate(currentDate.getDate() + amount);
    this.selectedDate$.next(newDate);
  }
  onDateChange(newDate: Date | null): void {
    if (newDate) {
      this.selectedDate$.next(newDate);
    }
  }

  openDetailsModal(item: EnrichedDoctorAppointment): void {
    this.selectedAppointmentForModal = item;
    this.isDetailsModalVisible = true;
  }
  closeDetailsModal(): void {
    this.isDetailsModalVisible = false;
    this.selectedAppointmentForModal = null;
  }

  updateStatus(newStatus: string): void {
    if (!this.selectedAppointmentForModal) return;

    const updatedAppointment = { ...this.selectedAppointmentForModal.appointment };
    updatedAppointment.status = newStatus;

    this.appointmentService.updateAppointment(updatedAppointment).subscribe({
      next: () => {
        this.alertService.success(`La cita ha sido marcada como ${newStatus.toLowerCase()}.`);
        this.closeDetailsModal();
        this.refreshAppointments$.next();
      },
      error: (err: any) => {
        console.error('Error al actualizar el estado:', err);
        this.alertService.error('Hubo un error al actualizar el estado de la cita.');
      }
    });
  }

  getPendingAppointmentsCount(appointments: EnrichedDoctorAppointment[]): number {
    return appointments.filter(app => app.appointment.status === 'PENDIENTE').length;
  }
}