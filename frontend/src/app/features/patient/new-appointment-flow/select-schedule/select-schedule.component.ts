import { CommonModule, Location, formatDate } from '@angular/common';
import { Component, Inject, LOCALE_ID, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Observable, map, tap } from 'rxjs';
import { CatalogService } from '../../../../core/services/catalog.service';
import { Doctor } from '../../../../shared/models/doctor.model';
import { Schedule } from '../../../../shared/models/schedule.model';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { AppointmentService } from '../../../../core/services/appointment.service';
import { AuthService } from '../../../../core/services/auth.service';
import { AlertService } from '../../../../core/services/alert.service';

import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-select-schedule',
  standalone: true,
  imports: [
    CommonModule, RouterLink, ModalComponent, ReactiveFormsModule,
    MatDatepickerModule, MatNativeDateModule, MatFormFieldModule, MatInputModule
  ],
  templateUrl: './select-schedule.component.html',
  styleUrls: ['./select-schedule.component.css']
})
export class SelectScheduleComponent implements OnInit {
  doctorId!: number;
  doctor$!: Observable<Doctor>;
  timeSlots$!: Observable<string[]>;
  selectedDoctor: Doctor | null = null;
  selectedDate: Date = new Date();
  selectedTime: string | null = null;
  isConfirmModalVisible = false;

  constructor(
    private route: ActivatedRoute,
    private catalogService: CatalogService,
    private appointmentService: AppointmentService,
    private authService: AuthService,
    private router: Router,
    private location: Location,
    private alertService: AlertService, 
    @Inject(LOCALE_ID) private locale: string
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('doctorId');
      if (id) {
        this.doctorId = +id;
        this.loadDoctorData();
      }
    });
  }

  loadDoctorData(): void {
    this.doctor$ = this.catalogService.getDoctorById(this.doctorId).pipe(
      tap(doctor => this.selectedDoctor = doctor)
    );
    this.updateScheduleForDate(this.selectedDate);
  }

  updateScheduleForDate(date: Date): void {
    this.selectedDate = date;
    this.selectedTime = null;
    const formattedDate = formatDate(date, 'yyyy-MM-dd', this.locale);
    this.timeSlots$ = this.appointmentService.getAvailableSlots(this.doctorId, formattedDate);
  }

  selectTime(time: string): void { this.selectedTime = time; }
  goBack(): void { this.location.back(); }
  openConfirmModal(): void { this.isConfirmModalVisible = true; }
  closeConfirmModal(): void { this.isConfirmModalVisible = false; }


  confirmAppointment(): void {
    const userDetails = this.authService.getUserDetails();
    if (!userDetails || !this.selectedDoctor || !this.selectedDate || !this.selectedTime) {
      console.error('Faltan datos para confirmar la cita');
      return;
    }
    const date = formatDate(this.selectedDate, 'yyyy-MM-dd', this.locale);
    const appointmentData = {
      patientId: userDetails.userId,
      doctorId: this.selectedDoctor.id,
      specialtyId: this.selectedDoctor.specialty.id,
      date: date,
      time: `${this.selectedTime}:00`,
      status: 'PENDIENTE'
    };

    this.appointmentService.createAppointment(appointmentData).subscribe({
      next: (newAppointment) => {
        console.log('Cita creada exitosamente!', newAppointment);
        this.alertService.success('¡Tu cita ha sido agendada con éxito!');
        this.closeConfirmModal();
        this.router.navigate(['/patient-dashboard']);
      },
      error: (err) => {
        console.error('Error al crear la cita:', err);
        this.alertService.error('Hubo un error al agendar tu cita. Por favor, intenta de nuevo.');
        this.closeConfirmModal();
      }
    });
  }
}