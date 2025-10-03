import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { Router } from "@angular/router"
import { AppointmentService } from "../../../core/services/appointment.service"
import { CatalogService } from "../../../core/services/catalog.service"
import type { Appointment, Doctor, Specialty, Schedule } from "../../../shared/models/appointment.model"

@Component({
  selector: "app-appointment-form",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./appointment-form.component.html",
  styleUrl: "./appointment-form.component.css",
})
export class AppointmentFormComponent implements OnInit {
  specialties: Specialty[] = []
  doctors: Doctor[] = []
  schedules: Schedule[] = []

  selectedSpecialtyId: number | null = null
  selectedDoctorId: number | null = null
  selectedDate = ""
  selectedTime = ""

  errorMessage = ""
  successMessage = ""
  isLoading = false

  constructor(
    private appointmentService: AppointmentService,
    private catalogService: CatalogService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadSpecialties()
  }

  loadSpecialties(): void {
    this.catalogService.getSpecialties().subscribe({
      next: (data) => {
        this.specialties = data
      },
      error: (error) => {
        this.errorMessage = "Error al cargar las especialidades"
        console.error(error)
      },
    })
  }

  onSpecialtyChange(): void {
    if (this.selectedSpecialtyId) {
      this.catalogService.getDoctorsBySpecialty(this.selectedSpecialtyId).subscribe({
        next: (data) => {
          this.doctors = data
          this.selectedDoctorId = null
          this.schedules = []
        },
        error: (error) => {
          this.errorMessage = "Error al cargar los doctores"
          console.error(error)
        },
      })
    }
  }

  onDoctorChange(): void {
    if (this.selectedDoctorId) {
      this.catalogService.getSchedulesByDoctor(this.selectedDoctorId).subscribe({
        next: (data) => {
          this.schedules = data
        },
        error: (error) => {
          this.errorMessage = "Error al cargar los horarios"
          console.error(error)
        },
      })
    }
  }

  getDayName(dayOfWeek: number): string {
    const days = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]
    return days[dayOfWeek % 7]
  }

  onSubmit(): void {
    if (!this.selectedSpecialtyId || !this.selectedDoctorId || !this.selectedDate || !this.selectedTime) {
      this.errorMessage = "Por favor complete todos los campos"
      return
    }

    this.isLoading = true
    this.errorMessage = ""
    this.successMessage = ""

    const appointment: Appointment = {
      patientId: 1,
      doctorId: this.selectedDoctorId,
      specialtyId: this.selectedSpecialtyId,
      date: this.selectedDate,
      time: this.selectedTime,
      status: "PENDING",
    }

    this.appointmentService.createAppointment(appointment).subscribe({
      next: (response) => {
        this.successMessage = "Cita creada exitosamente"
        this.isLoading = false
        setTimeout(() => {
          this.router.navigate(["/appointments"])
        }, 2000)
      },
      error: (error) => {
        this.errorMessage = error.error?.message || "Error al crear la cita"
        this.isLoading = false
        console.error(error)
      },
    })
  }
}
