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

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ["", [Validators.required]],
      password: ["", [Validators.required]],
    })
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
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
