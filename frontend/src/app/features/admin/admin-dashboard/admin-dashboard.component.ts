import { Component, OnInit, Inject, LOCALE_ID } from '@angular/core';
import { CommonModule, formatDate } from '@angular/common';
import { forkJoin, map, Observable } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { CatalogService } from '../../../core/services/catalog.service';
import { AppointmentService } from '../../../core/services/appointment.service';

// Interfaz para agrupar las estadísticas
export interface DashboardStats {
  usersCount: number;
  doctorsCount: number;
  todayAppointmentsCount: number;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {

  stats$!: Observable<DashboardStats>;

  constructor(
    private authService: AuthService,
    private catalogService: CatalogService,
    private appointmentService: AppointmentService,
    @Inject(LOCALE_ID) private locale: string
  ) {}

  ngOnInit(): void {
    // Obtenemos la fecha de hoy en formato 'yyyy-MM-dd'
    const today = formatDate(new Date(), 'yyyy-MM-dd', this.locale);

    // Definimos las tres llamadas a la API que necesitamos
    const users$ = this.authService.getUsers();
    const doctors$ = this.catalogService.getDoctors();
    const todayAppointments$ = this.appointmentService.getAppointmentsByDate(today);

    // UsamosforkJoin para ejecutar todas las llamadas en paralelo
    this.stats$ = forkJoin({
      users: users$,
      doctors: doctors$,
      appointments: todayAppointments$
    }).pipe(
      // Mapeamos los resultados para obtener solo los conteos
      map(({ users, doctors, appointments }) => ({
        usersCount: users.length,
        doctorsCount: doctors.length,
        todayAppointmentsCount: appointments.length
      }))
    );
  }
}