import { Component, OnInit, Inject, LOCALE_ID, Pipe, PipeTransform } from '@angular/core';
import { CommonModule, formatDate } from '@angular/common';
import { forkJoin, map, Observable } from 'rxjs';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CatalogService } from '../../../core/services/catalog.service';
import { AppointmentService } from '../../../core/services/appointment.service';

// Interfaz para agrupar las estadísticas
export interface DashboardStats {
  usersCount: number;
  doctorsCount: number;
  todayAppointmentsCount: number;
  specialtiesCount: number;
  usersThisMonth?: number;
  newDoctorsThisMonth?: number;
  newSpecialtiesThisMonth?: number;
  recentDoctors?: any[];
  recentSpecialties?: any[];
  usersByYear?: { year: number; count: number }[];
}

@Pipe({ name: 'max', standalone: true })
export class MaxPipe implements PipeTransform {
  transform<T extends Record<string, any>>(items: T[] | null | undefined, key: keyof T): number {
    if (!items || items.length === 0) return 0;
    return items.reduce((m, it) => Math.max(m, Number(it[key] ?? 0)), 0);
  }
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MaxPipe],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {

  stats$!: Observable<DashboardStats>;
  lastUpdated: Date = new Date();

  constructor(
    private authService: AuthService,
    private catalogService: CatalogService,
    private appointmentService: AppointmentService,
    @Inject(LOCALE_ID) private locale: string
  ) {}

  ngOnInit(): void {
    // Obtenemos la fecha de hoy en formato 'yyyy-MM-dd'
    const today = formatDate(new Date(), 'yyyy-MM-dd', this.locale);

    // Definimos las llamadas a la API que necesitamos
    const users$ = this.authService.getUsers();
    const doctors$ = this.catalogService.getDoctors();
    const todayAppointments$ = this.appointmentService.getAppointmentsByDate(today);
    const specialties$ = this.catalogService.getSpecialties();

    // UsamosforkJoin para ejecutar todas las llamadas en paralelo
    this.stats$ = forkJoin({
      users: users$,
      doctors: doctors$,
      appointments: todayAppointments$,
      specialties: specialties$
    }).pipe(
      // Mapeamos los resultados para obtener solo los conteos
      map(({ users, doctors, appointments, specialties }) => {
        const now = new Date();
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

        const safeCountInMonth = (items: any[], dateKey: string) => {
          if (!Array.isArray(items)) return 0;
          return items.filter((it) => {
            const value = (it as any)?.[dateKey];
            const d = value ? new Date(value) : undefined;
            return d ? d >= monthStart && d <= now : false;
          }).length;
        };

        const usersThisMonth = safeCountInMonth(users as any[], 'createdAt');
        const newDoctorsThisMonth = safeCountInMonth(doctors as any[], 'createdAt');
        const newSpecialtiesThisMonth = safeCountInMonth(specialties as any[], 'createdAt');

        const sortByDateDesc = (arr: any[], key: string) =>
          Array.isArray(arr)
            ? [...arr].sort((a, b) => {
                const da = a?.[key] ? new Date(a[key]).getTime() : 0;
                const db = b?.[key] ? new Date(b[key]).getTime() : 0;
                return db - da;
              })
            : [];

        const recentDoctors = sortByDateDesc(doctors as any[], 'createdAt').slice(0, 5);
        const recentSpecialties = sortByDateDesc(specialties as any[], 'createdAt').slice(0, 5);

        // Aggregate users per year for a lightweight chart
        const usersByYearMap = new Map<number, number>();
        if (Array.isArray(users)) {
          (users as any[]).forEach((u) => {
            const created = u?.['createdAt'] ? new Date(u['createdAt']) : undefined;
            const year = created ? created.getFullYear() : undefined;
            if (year) usersByYearMap.set(year, (usersByYearMap.get(year) || 0) + 1);
          });
        }
        const usersByYear = Array.from(usersByYearMap.entries())
          .sort((a, b) => a[0] - b[0])
          .map(([year, count]) => ({ year, count }));

        return {
          usersCount: users.length,
          doctorsCount: doctors.length,
          todayAppointmentsCount: appointments.length,
          specialtiesCount: specialties.length,
          usersThisMonth,
          newDoctorsThisMonth,
          newSpecialtiesThisMonth,
          recentDoctors,
          recentSpecialties,
          usersByYear,
        } as DashboardStats;
      })
    );
  }
}