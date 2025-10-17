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

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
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