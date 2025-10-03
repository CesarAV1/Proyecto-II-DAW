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
