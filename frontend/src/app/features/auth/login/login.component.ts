<<<<<<< HEAD
// (imports se mantienen igual)
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AlertService } from '../../../core/services/alert.service';

@Component({
  // ... (selector, imports, etc. se mantienen igual)
  selector: 'app-login',
  standalone: true,
  imports: [ CommonModule, ReactiveFormsModule, RouterLink ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
=======
import { CommonModule } from "@angular/common"
import { Component, type OnInit } from "@angular/core"
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms"
import { Router, RouterLink } from "@angular/router"
import { AuthService } from "../../../core/services/auth.service"

@Component({
  selector: "app-login",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: "./login.component.html",
  styleUrl: "./login.component.css",
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup
  errorMessage: string | null = null
  isLoading = false
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
<<<<<<< HEAD
    private alertService: AlertService
=======
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
<<<<<<< HEAD
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
=======
      username: ["", [Validators.required]],
      password: ["", [Validators.required]],
    })
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
<<<<<<< HEAD
      this.loginForm.markAllAsTouched();
      return;
    }

    const credentials = {
      username: this.loginForm.value.email,
      password: this.loginForm.value.password
    };

    this.authService.login(credentials).subscribe({
      next: () => {
        this.alertService.success('¡Inicio de sesión exitoso!');
        
        const userDetails = this.authService.getUserDetails();
        if (userDetails && userDetails.roles) {
          if (userDetails.roles.includes('ROLE_ADMIN')) {
            this.router.navigate(['/admin-dashboard']);
          } else if (userDetails.roles.includes('ROLE_MEDICO')) {
            this.router.navigate(['/doctor-dashboard']);
          } else {
            this.router.navigate(['/patient-dashboard']);
          }
        } else {
          //en caso de que no se obtengan roles, por defecto se redirige al dashboard de paciente
          this.router.navigate(['/patient-dashboard']);
        }
      },
      error: (err: any) => {
        console.error('Error en el login:', err);
        this.alertService.error('Correo o contraseña incorrectos. Por favor, intente de nuevo.');
      }
    });
  }
}
=======
      this.loginForm.markAllAsTouched()
      return
    }

    this.errorMessage = null
    this.isLoading = true

    const credentials = {
      username: this.loginForm.value.username,
      password: this.loginForm.value.password,
    }

    this.authService.login(credentials).subscribe({
      next: (response) => {
        console.log("[v0] Login exitoso", response)
        this.isLoading = false
        this.router.navigate(["/appointments"])
      },
      error: (err) => {
        console.error("[v0] Error en el login:", err)
        this.isLoading = false
        this.errorMessage = "Usuario o contraseña incorrectos. Por favor, intente de nuevo."
      },
    })
  }
}
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
