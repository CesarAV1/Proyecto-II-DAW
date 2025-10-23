import type { Routes } from "@angular/router"
import { LoginComponent } from "./features/auth/login/login.component"
import { RegisterComponent } from "./features/auth/register/register.component"
import { authGuard } from "./core/guards/auth.guard"
import { PatientLayoutComponent } from "./features/patient/patient-layout/patient-layout.component"
import { PatientDashboardComponent } from "./features/patient/patient-dashboard/patient-dashboard.component"
import { SearchDoctorsComponent } from "./features/patient/new-appointment-flow/search-doctors/search-doctors.component"
import { SelectScheduleComponent } from "./features/patient/new-appointment-flow/select-schedule/select-schedule.component"
import { AppointmentHistoryComponent } from "./features/patient/appointment-history/appointment-history.component"
import { DoctorLayoutComponent } from "./features/doctor/doctor-layout/doctor-layout.component"
import { ScheduleManagementComponent } from "./features/doctor/schedule-management/schedule-management.component"
import { DoctorAgendaComponent } from "./features/doctor/doctor-agenda/doctor-agenda.component"
import { AdminLayoutComponent } from "./features/admin/admin-layout/admin-layout.component"
import { AdminDashboardComponent } from "./features/admin/admin-dashboard/admin-dashboard.component"
import { SpecialtyManagementComponent } from "./features/admin/specialty-management/specialty-management.component"
import { DoctorManagementComponent } from "./features/admin/doctor-management/doctor-management.component"
import { UserManagementComponent } from "./features/admin/user-management/user-management.component"
import { HomeComponent } from "./features/home/home.component"
import { PatientProfileComponent } from "./features/patient/patient-profile/patient-profile.component"

export const routes: Routes = [
  {
    path: "",
    component: HomeComponent,
    pathMatch: "full",
  },

  {
    path: "login",
    component: LoginComponent,
  },

  {
    path: "register",
    component: RegisterComponent,
  },

  {
    path: "patient-dashboard",
    component: PatientLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: "",
        component: PatientDashboardComponent,
      },

      {
        path: "profile",
        component: PatientProfileComponent,
      },

      {
        path: "new-appointment",
        component: SearchDoctorsComponent,
      },

      {
        path: "select-schedule/:doctorId",
        component: SelectScheduleComponent,
      },

      {
        path: "history",
        component: AppointmentHistoryComponent,
      },
    ],
  },

  {
    path: "doctor-dashboard",
    component: DoctorLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: "",
        component: DoctorAgendaComponent,
      },
      {
        path: "schedule-management",
        component: ScheduleManagementComponent,
      },
    ],
  },

  {
    path: "admin-dashboard",
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: "",
        component: AdminDashboardComponent,
      },
      {
        path: "specialties",
        component: SpecialtyManagementComponent,
      },

      {
        path: "doctors",
        component: DoctorManagementComponent,
      },

      {
        path: "users",
        component: UserManagementComponent,
      },
    ],
  },
]
