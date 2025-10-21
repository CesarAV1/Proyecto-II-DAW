import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BehaviorSubject, Observable, switchMap, tap } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { CatalogService } from '../../../core/services/catalog.service';
import { AlertService } from '../../../core/services/alert.service';
import { Schedule } from '../../../shared/models/schedule.model';
import { Doctor } from '../../../shared/models/doctor.model';

@Component({
  selector: 'app-schedule-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './schedule-management.component.html',
  styleUrls: ['./schedule-management.component.css']
})
export class ScheduleManagementComponent implements OnInit {

  schedules$!: Observable<Schedule[]>;
  scheduleForm!: FormGroup;
  doctor: Doctor | null = null;

  private refreshSchedules$ = new BehaviorSubject<void>(undefined);

  // Mapeo para mostrar los nombres de los días
  dayOfWeekMap: { [key: number]: string } = {
    1: 'Lunes', 2: 'Martes', 3: 'Miércoles', 4: 'Jueves', 5: 'Viernes', 6: 'Sábado', 7: 'Domingo'
  };

  constructor(
    private authService: AuthService,
    private catalogService: CatalogService,
    private alertService: AlertService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.scheduleForm = this.fb.group({
      dayOfWeek: ['', [Validators.required]],
      startTime: ['', [Validators.required]],
      endTime: ['', [Validators.required]]
    });

    const userDetails = this.authService.getUserDetails();
    if (userDetails && userDetails.sub) {
      // Obtenemos el perfil del doctor una sola vez
      this.catalogService.getDoctorByEmail(userDetails.sub).pipe(
        tap(doctor => this.doctor = doctor)
      ).subscribe(() => {
        // Una vez que tenemos al doctor, configuramos el observable de horarios
        this.schedules$ = this.refreshSchedules$.pipe(
          switchMap(() => this.catalogService.getSchedulesByDoctorId(this.doctor!.id))
        );
      });
    }
  }

  // Método para añadir un nuevo horario
  addSchedule(): void {
    if (this.scheduleForm.invalid || !this.doctor) return;

    const newSchedule = {
      ...this.scheduleForm.value,
      doctor: this.doctor
    };

    this.catalogService.createSchedule(newSchedule).subscribe({
      next: () => {
        this.alertService.success('Nuevo horario añadido con éxito.');
        this.scheduleForm.reset();
        this.refreshSchedules$.next();
      },
      error: (err) => {
        console.error('Error al añadir horario:', err);
        this.alertService.error('Hubo un error al añadir el nuevo horario.');
      }
    });
  }

  // Método para eliminar un horario
  deleteSchedule(scheduleId: number): void {
    if (window.confirm('¿Estás seguro de que deseas eliminar este bloque de horario?')) {
      this.catalogService.deleteSchedule(scheduleId).subscribe({
        next: () => {
          this.alertService.success('Horario eliminado con éxito.');
          this.refreshSchedules$.next();
        },
        error: (err) => {
          console.error('Error al eliminar horario:', err);
          this.alertService.error('Hubo un error al eliminar el horario.');
        }
      });
    }
  }
}