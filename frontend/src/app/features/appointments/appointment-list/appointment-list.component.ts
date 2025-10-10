import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { Router } from "@angular/router"
import { AppointmentService } from "../../../core/services/appointment.service"
import { CatalogService } from "../../../core/services/catalog.service"
import type { Appointment, Doctor } from "../../../shared/models/appointment.model"

@Component({
  selector: "app-appointment-list",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./appointment-list.component.html",
  styleUrl: "./appointment-list.component.css",
})
export class AppointmentListComponent implements OnInit {
  appointments: Appointment[] = []
  doctors: Map<number, Doctor> = new Map()
  isLoading = true
  errorMessage = ""

  constructor(
    private appointmentService: AppointmentService,
    private catalogService: CatalogService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadAppointments()
  }

  loadAppointments(): void {
    const patientId = 1

    this.appointmentService.getAppointmentsByPatient(patientId).subscribe({
      next: (data) => {
        this.appointments = data
        this.loadDoctorsInfo()
      },
      error: (error) => {
        this.errorMessage = "Error al cargar las citas"
        this.isLoading = false
        console.error(error)
      },
    })
  }

  loadDoctorsInfo(): void {
    const doctorIds = [...new Set(this.appointments.map((a) => a.doctorId))]

    let loadedCount = 0
    doctorIds.forEach((doctorId) => {
      this.catalogService.getDoctorById(doctorId).subscribe({
        next: (doctor) => {
          this.doctors.set(doctorId, doctor)
          loadedCount++
          if (loadedCount === doctorIds.length) {
            this.isLoading = false
          }
        },
        error: (error) => {
          console.error(`Error al cargar doctor ${doctorId}:`, error)
          loadedCount++
          if (loadedCount === doctorIds.length) {
            this.isLoading = false
          }
        },
      })
    })

    if (doctorIds.length === 0) {
      this.isLoading = false
    }
  }

  getDoctorName(doctorId: number): string {
    const doctor = this.doctors.get(doctorId)
    return doctor ? `Dr. ${doctor.firstName} ${doctor.lastName}` : "Cargando..."
  }

  getStatusLabel(status: string): string {
    const statusMap: { [key: string]: string } = {
      PENDING: "Pendiente",
      CONFIRMED: "Confirmada",
      CANCELLED: "Cancelada",
      COMPLETED: "Completada",
    }
    return statusMap[status] || status
  }

  getStatusClass(status: string): string {
    return `status-${status.toLowerCase()}`
  }

  navigateToNewAppointment(): void {
    this.router.navigate(["/appointments/new"])
  }

  deleteAppointment(id: number | undefined): void {
    if (!id) return

    if (confirm("¿Está seguro de que desea cancelar esta cita?")) {
      this.appointmentService.deleteAppointment(id).subscribe({
        next: () => {
          this.appointments = this.appointments.filter((a) => a.id !== id)
        },
        error: (error) => {
          this.errorMessage = "Error al cancelar la cita"
          console.error(error)
        },
      })
    }
  }
}
