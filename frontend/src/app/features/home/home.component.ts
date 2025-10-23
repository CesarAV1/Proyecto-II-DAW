import { Component, type OnInit, ElementRef, HostListener } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink, Router } from "@angular/router"
import { CatalogService } from "../../core/services/catalog.service"
import { AuthService } from "../../core/services/auth.service"
import type { Specialty } from "../../shared/models/specialty.model"
import type { Doctor } from "../../shared/models/doctor.model"

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./home.component.html",
  styleUrl: "./home.component.css",
})
export class HomeComponent implements OnInit {
  specialties: Specialty[] = []
  doctors: Doctor[] = []
  isLoading = true
  isLoggedIn = false
  userName: string | null = null
  userRole: string | null = null
  isUserMenuOpen = false

  constructor(
    private catalogService: CatalogService,
    private router: Router,
    private authService: AuthService,
    private eRef: ElementRef,
  ) {}

  @HostListener("document:click", ["$event"])
  clickout(event: Event) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.isUserMenuOpen = false
    }
  }

  ngOnInit(): void {
    this.loadSpecialties()
    this.loadDoctors()
    this.checkAuthStatus()
  }

  checkAuthStatus(): void {
    const userDetails = this.authService.getUserDetails()
    if (userDetails && userDetails.firstName) {
      this.isLoggedIn = true
      this.userName = userDetails.firstName
      this.userRole = userDetails.roles && userDetails.roles.length > 0 ? userDetails.roles[0] : null
    }
  }

  loadSpecialties(): void {
    this.catalogService.getSpecialties().subscribe({
      next: (data) => {
        this.specialties = data.slice(0, 6)
      },
      error: (err) => {
        console.error("Error loading specialties:", err)
        this.isLoading = false
      },
    })
  }

  loadDoctors(): void {
    this.catalogService.getDoctors().subscribe({
      next: (data) => {
        this.doctors = data.slice(0, 6)
        this.isLoading = false
      },
      error: (err) => {
        console.error("Error loading doctors:", err)
        this.isLoading = false
      },
    })
  }

  getButtonText(): string {
    if (this.isLoggedIn && this.userRole === 'ROLE_MEDICO') {
      return 'Agenda Médica'
    }
    return 'Agendar Cita'
  }

  scheduleAppointment(): void {
    if (this.isLoggedIn) {
      if (this.userRole === 'ROLE_MEDICO') {
        this.router.navigate(["/doctor-dashboard"])
      } else {
        this.router.navigate(["/patient-dashboard/new-appointment"])
      }
    } else {
      this.router.navigate(["/register"])
    }
  }

  toggleUserMenu(): void {
    this.isUserMenuOpen = !this.isUserMenuOpen
  }

  logout(): void {
    this.authService.logout()
    this.isLoggedIn = false
    this.userName = null
    this.userRole = null
    this.router.navigate(["/"])
  }
}
