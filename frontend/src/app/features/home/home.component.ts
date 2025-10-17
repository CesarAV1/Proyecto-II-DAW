import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink, Router } from "@angular/router"
import { CatalogService } from "../../core/services/catalog.service"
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

  constructor(
    private catalogService: CatalogService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadSpecialties()
    this.loadDoctors()
  }

  loadSpecialties(): void {
    this.catalogService.getSpecialties().subscribe({
      next: (data) => {
        this.specialties = data.slice(0, 6) // Mostrar solo 6 especialidades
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
        this.doctors = data.slice(0, 6) // Mostrar solo 6 médicos
        this.isLoading = false
      },
      error: (err) => {
        console.error("Error loading doctors:", err)
        this.isLoading = false
      },
    })
  }

  scheduleAppointment(): void {
    this.router.navigate(["/register"])
  }
}
