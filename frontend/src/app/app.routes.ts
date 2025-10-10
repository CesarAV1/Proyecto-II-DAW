<<<<<<< HEAD
import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component'; 
import { authGuard } from './core/guards/auth.guard';
import { PatientLayoutComponent } from './features/patient/patient-layout/patient-layout.component';
import { PatientDashboardComponent } from './features/patient/patient-dashboard/patient-dashboard.component';
import { SearchDoctorsComponent } from './features/patient/new-appointment-flow/search-doctors/search-doctors.component';
import { SelectScheduleComponent } from './features/patient/new-appointment-flow/select-schedule/select-schedule.component';
import { AppointmentHistoryComponent } from './features/patient/appointment-history/appointment-history.component'; 
import { DoctorLayoutComponent } from './features/doctor/doctor-layout/doctor-layout.component';
import { ScheduleManagementComponent } from './features/doctor/schedule-management/schedule-management.component';
import { DoctorAgendaComponent } from './features/doctor/doctor-agenda/doctor-agenda.component';
import { AdminLayoutComponent } from './features/admin/admin-layout/admin-layout.component';
import { AdminDashboardComponent } from './features/admin/admin-dashboard/admin-dashboard.component';
import { SpecialtyManagementComponent } from './features/admin/specialty-management/specialty-management.component';
import { DoctorManagementComponent } from './features/admin/doctor-management/doctor-management.component';
import { UserManagementComponent } from './features/admin/user-management/user-management.component';



export const routes: Routes = [
    // Redirección por defecto: si el usuario va a la raíz, lo enviamos a /login
    { 
        path: '', 
        redirectTo: 'login', 
        pathMatch: 'full' 
    },
    
    { 
        path: 'login', 
        component: LoginComponent 
    },
    
    {
        path: 'register',
        component: RegisterComponent
    },

    {
        path: 'patient-dashboard',
        component: PatientLayoutComponent, //  Cargamos el Layout como componente principal de la ruta
        canActivate: [authGuard],         // Protege el layout y todas sus rutas hijas
        children: [                       // aca definimos las rutas hijas que se renderizarán dentro del layout
            { 
                path: '', 
                component: PatientDashboardComponent 
            },

            {
                path: 'new-appointment', 
                component: SearchDoctorsComponent
            },

            {
                path: 'select-schedule/:doctorId', 
                component: SelectScheduleComponent
            },

            {
                path: 'history', 
                component: AppointmentHistoryComponent
            }
            
        ]
    },

    {
        path: 'doctor-dashboard',
        component: DoctorLayoutComponent,
        canActivate: [authGuard],
        children: [
            {
                path: '', 
                component: DoctorAgendaComponent
            },
            {
                path: 'schedule-management', 
                component: ScheduleManagementComponent
            }
        ]
    },

    {
        path: 'admin-dashboard',
        component: AdminLayoutComponent,
        canActivate: [authGuard],
        children: [
            {
                path: '', 
                component: AdminDashboardComponent
            },
            {
                path: 'specialties', 
                component: SpecialtyManagementComponent
            },

            {
                path: 'doctors', 
                component: DoctorManagementComponent
            },

            {
                path: 'users',
                component: UserManagementComponent
            }

        ]
    }
];
=======
import type { Routes } from "@angular/router"
import { LoginComponent } from "./features/auth/login/login.component"
import { RegisterComponent } from "./features/auth/register/register.component"
import { LandingComponent } from "./features/auth/public/landing/landing.component"
import { AppointmentListComponent } from "./features/appointments/appointment-list/appointment-list.component"
import { AppointmentFormComponent } from "./features/appointments/appointment-form/appointment-form.component"

export const routes: Routes = [
  {
    path: "",
    component: LandingComponent,
  },
  // Ruta para el componente de Login
  {
    path: "login",
    component: LoginComponent,
  },
  // Ruta para el componente de Register
  {
    path: "register",
    component: RegisterComponent,
  },
  {
    path: "appointments",
    component: AppointmentListComponent,
  },
  {
    path: "appointments/new",
    component: AppointmentFormComponent,
  },
]
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
