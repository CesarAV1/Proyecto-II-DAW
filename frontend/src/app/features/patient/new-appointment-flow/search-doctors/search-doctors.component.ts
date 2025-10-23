import { CommonModule } from "@angular/common"
import { Component, type OnInit } from "@angular/core"
import { type Observable, of, forkJoin, switchMap, map } from "rxjs"
import type { Doctor } from "../../../../shared/models/doctor.model"
import type { Specialty } from "../../../../shared/models/specialty.model"
import type { Schedule } from "../../../../shared/models/schedule.model"
import { CatalogService } from "../../../../core/services/catalog.service"
import { AppointmentService } from "../../../../core/services/appointment.service"
import { AlertService } from "../../../../core/services/alert.service"
import { AuthService } from "../../../../core/services/auth.service"
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms"
import { RouterLink } from "@angular/router"
import { ModalComponent } from "../../../../shared/components/modal/modal.component"

interface TimeSlot {
  time: string
  available: boolean
}

interface DoctorSchedule {
  id: number
  dayOfWeek: number
  startTime: string
  endTime: string
  timeRange: string
}

@Component({
  selector: "app-search-doctors",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, ModalComponent],
  templateUrl: "./search-doctors.component.html",
  styleUrls: ["./search-doctors.component.css"],
})
export class SearchDoctorsComponent implements OnInit {
  specialties$!: Observable<Specialty[]>
  doctors$!: Observable<Doctor[]>
  enrichedAppointments$!: Observable<any[]>
  filterForm!: FormGroup

  isDetailsModalVisible = false
  isCancelModalVisible = false
  selectedAppointmentForModal: any = null

  isAppointmentModalVisible = false
  currentStep = 1
  appointmentForm!: FormGroup
  specialties: Specialty[] = []
  filteredDoctors: Doctor[] = []
  availableTimeSlots: TimeSlot[] = []
  doctorSchedules: DoctorSchedule[] = []
  selectedDate = ""
  isLoadingSlots = false
  selectedDoctorSchedules: DoctorSchedule[] = []

  constructor(
    private catalogService: CatalogService,
    private appointmentService: AppointmentService,
    private alertService: AlertService,
    private authService: AuthService,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    this.filterForm = this.fb.group({
      doctorName: [""],
      specialty: [""],
    })

    this.appointmentForm = this.fb.group({
      specialtyId: ["", Validators.required],
      doctorId: ["", Validators.required],
      date: ["", Validators.required],
      time: ["", Validators.required],
    })

    this.loadInitialData()
    this.setupFilterListeners()
    this.loadPatientAppointments()
  }

  loadInitialData(): void {
    this.specialties$ = this.catalogService.getSpecialties()
    this.doctors$ = this.catalogService.getDoctors()
    this.enrichedAppointments$ = of([])

    this.catalogService.getSpecialties().subscribe((specialties) => {
      this.specialties = specialties
    })
  }

  loadPatientAppointments(): void {
    const userDetails = this.authService.getUserDetails()
    if (userDetails && userDetails.userId) {
      const patientId = userDetails.userId
      this.enrichedAppointments$ = this.appointmentService.getAppointmentsByPatientId(patientId).pipe(
        switchMap(appointments => {
          if (appointments.length === 0) return of([])

          const today = new Date()
          today.setHours(0, 0, 0, 0)

          const futureAppointments = appointments.filter(app => {
            const appointmentDate = new Date(app.date)
            const isFuture = appointmentDate >= today
            const isActive = app.status === 'PENDIENTE' || app.status === 'CONFIRMADA'
            return isFuture && isActive
          })

          futureAppointments.sort((a, b) => {
            const dateA = new Date(`${a.date}T${a.time}`)
            const dateB = new Date(`${b.date}T${b.time}`)
            return dateA.getTime() - dateB.getTime()
          })

          if (futureAppointments.length === 0) return of([])

          const enrichedObs = futureAppointments.map(app =>
            forkJoin({
              doctor: this.catalogService.getDoctorById(app.doctorId),
              specialty: this.catalogService.getSpecialtyById(app.specialtyId)
            }).pipe(map(({ doctor, specialty }) => ({ appointment: app, doctor, specialty })))
          )
          return forkJoin(enrichedObs)
        })
      )
    }
  }

  setupFilterListeners(): void {
    this.filterForm.get("specialty")?.valueChanges.subscribe((specialtyId) => {
      if (specialtyId) {
        this.doctors$ = this.catalogService.getDoctorsBySpecialtyId(Number(specialtyId))
      } else {
        this.doctors$ = this.catalogService.getDoctors()
      }
    })
  }

  openAppointmentModal(): void {
    this.isAppointmentModalVisible = true
    this.currentStep = 1
    this.appointmentForm.reset()
    this.appointmentForm.patchValue({ date: this.getTodayDate() })
  }

  closeAppointmentModal(): void {
    this.isAppointmentModalVisible = false
    this.currentStep = 1
    this.appointmentForm.reset()
    this.filteredDoctors = []
    this.availableTimeSlots = []
    this.doctorSchedules = []
    this.selectedDoctorSchedules = []
    this.selectedDate = ""
  }

  selectSpecialty(specialtyId: number): void {
    this.appointmentForm.patchValue({ specialtyId })
    this.catalogService.getDoctorsBySpecialtyId(specialtyId).subscribe((doctors) => {
      this.filteredDoctors = doctors
      this.currentStep = 2
    })
  }

  selectDoctor(doctorId: number): void {
    this.appointmentForm.patchValue({ doctorId })
    this.loadDoctorSchedules(doctorId)
  }

  onDateChange(event: any): void {
    const date = event.target.value
    this.selectedDate = date
    this.appointmentForm.patchValue({ date })
    this.filterDoctorSchedulesByDate(date)
  }

  loadDoctorSchedules(doctorId: number): void {
    this.isLoadingSlots = true
    this.catalogService.getSchedulesByDoctorId(doctorId).subscribe({
      next: (schedules: Schedule[]) => {
        if (schedules.length === 0) {
          this.alertService.error("Este doctor aún no ha registrado sus horarios de atención. Por favor selecciona otro doctor o vuelve más tarde.")
          this.isLoadingSlots = false
          this.currentStep = 2
          return
        }

        this.doctorSchedules = schedules.map(schedule => ({
          id: schedule.id,
          dayOfWeek: schedule.dayOfWeek,
          startTime: schedule.startTime,
          endTime: schedule.endTime || this.calculateDefaultEndTime(schedule.startTime),
          timeRange: `${schedule.startTime} - ${schedule.endTime || this.calculateDefaultEndTime(schedule.startTime)}`
        }))
        this.isLoadingSlots = false
        this.currentStep = 3
      },
      error: () => {
        this.alertService.error("Error al cargar horarios del doctor")
        this.isLoadingSlots = false
        this.currentStep = 2
      },
    })
  }

  filterDoctorSchedulesByDate(date: string): void {
    if (!date) return

    const [year, month, day] = date.split('-').map(Number)
    const selectedDate = new Date(year, month - 1, day)
    const dayOfWeek = selectedDate.getDay()
    const backendDayOfWeek = dayOfWeek === 0 ? 7 : dayOfWeek

    this.selectedDoctorSchedules = this.doctorSchedules.filter(schedule =>
      schedule.dayOfWeek === backendDayOfWeek
    )

    if (this.selectedDoctorSchedules.length === 0) {
      const dayName = this.getDayName(backendDayOfWeek)
      const availableDays = this.doctorSchedules.map(s => this.getDayName(s.dayOfWeek)).join(', ')
      this.alertService.error(`${dayName} no está disponible. El doctor atiende: ${availableDays}`)
      this.availableTimeSlots = []
      return
    }

    this.loadAvailableTimeSlotsFromBackend(date)
  }

  loadAvailableTimeSlotsFromBackend(date: string): void {
    const doctorId = this.appointmentForm.get('doctorId')?.value
    if (!doctorId) {
      this.alertService.error("No se ha seleccionado un doctor")
      return
    }

    this.isLoadingSlots = true
    this.appointmentService.getAvailableSlots(doctorId, date).subscribe({
      next: (availableSlots: string[]) => {
        this.availableTimeSlots = availableSlots.map(time => ({
          time: time,
          available: true
        }))
        this.isLoadingSlots = false
        
        if (this.availableTimeSlots.length === 0) {
          this.alertService.error("No hay horarios disponibles para este día. Por favor selecciona otro día.")
        }
      },
      error: (error) => {
        console.error("Error al cargar horarios disponibles:", error)
        this.alertService.error("Error al cargar horarios disponibles. Usando horarios del doctor.")
        this.generateAvailableTimeSlots()
        this.isLoadingSlots = false
      }
    })
  }

  generateAvailableTimeSlots(): void {
    this.availableTimeSlots = []

    this.selectedDoctorSchedules.forEach(schedule => {
      const startTime = this.parseTime(schedule.startTime)
      const endTime = this.parseTime(schedule.endTime)

      let currentTime = new Date(startTime)

      while (currentTime < endTime) {
        const timeString = currentTime.toTimeString().substring(0, 5)
        this.availableTimeSlots.push({
          time: timeString,
          available: true
        })
        currentTime.setMinutes(currentTime.getMinutes() + 30)
      }
    })

    if (this.availableTimeSlots.length === 0) {
      this.alertService.error("No hay horarios disponibles para este día. Por favor selecciona otro día.")
    }
  }

  parseTime(timeString: string): Date {
    const [hours, minutes] = timeString.split(':').map(Number)
    const date = new Date()
    date.setHours(hours, minutes, 0, 0)
    return date
  }

  selectTimeSlot(time: string): void {
    this.appointmentForm.patchValue({ time })
    this.currentStep = 4
  }

  goToPreviousStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--
    }
  }

  confirmAppointment(): void {
    if (this.appointmentForm.valid) {
      const userDetails = this.authService.getUserDetails()
      if (!userDetails || !userDetails.sub) {
        this.alertService.error("No se pudo obtener la información del usuario")
        return
      }
      const formData = this.appointmentForm.value
      const appointmentData = {
        patientId: userDetails.userId,
        doctorId: parseInt(formData.doctorId),
        specialtyId: parseInt(formData.specialtyId),
        date: formData.date,
        time: formData.time + ":00",
        status: "PENDIENTE"
      }

      console.log("Datos a enviar al backend:", appointmentData)

      this.appointmentService.createAppointment(appointmentData).subscribe({
        next: () => {
          this.alertService.success("Cita agendada exitosamente")
          this.closeAppointmentModal()
          this.loadPatientAppointments()
        },
        error: (error) => {
          console.error("Error al crear la cita:", error)
          this.alertService.error("Error al agendar la cita. Verifica que todos los datos sean correctos.")
        },
      })
    } else {
      console.log("Formulario inválido:", this.appointmentForm.errors)
      console.log("Valores del formulario:", this.appointmentForm.value)
      this.alertService.error("Por favor completa todos los campos requeridos")
    }
  }

  getSelectedSpecialtyName(): string {
    const specialtyId = this.appointmentForm.get("specialtyId")?.value
    const specialty = this.specialties.find((s) => s.id === specialtyId)
    return specialty ? specialty.name : ""
  }

  getSelectedDoctorName(): string {
    const doctorId = this.appointmentForm.get("doctorId")?.value
    const doctor = this.filteredDoctors.find((d) => d.id === doctorId)
    return doctor ? `Dr. ${doctor.firstName} ${doctor.lastName}` : ""
  }

  openDetailsModal(item: any): void {
    this.selectedAppointmentForModal = item
    this.isDetailsModalVisible = true
  }

  closeDetailsModal(): void {
    this.isDetailsModalVisible = false
    this.selectedAppointmentForModal = null
  }

  openCancelModal(item: any): void {
    this.selectedAppointmentForModal = item
    this.isCancelModalVisible = true
  }

  closeCancelModal(): void {
    this.isCancelModalVisible = false
  }

  confirmCancellation(): void {
    if (this.selectedAppointmentForModal) {
      this.appointmentService.cancelAppointment(this.selectedAppointmentForModal.appointment.id).subscribe({
        next: () => {
          this.alertService.success('Cita cancelada exitosamente.')
          this.loadPatientAppointments()
          this.closeCancelModal()
        },
        error: (err: any) => {
          console.error('Error al cancelar la cita:', err)
          this.alertService.error('Hubo un error al cancelar la cita.')
          this.closeCancelModal()
        }
      })
    }
  }

  getTodayDate(): string {
    const today = new Date()
    return today.toISOString().split("T")[0]
  }

  getDayName(dayOfWeek: number): string {
    const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
    return days[dayOfWeek - 1] || 'Día no válido'
  }

  calculateDefaultEndTime(startTime: string): string {
    const start = new Date(`1970-01-01T${startTime}`)
    const end = new Date(start.getTime() + (4 * 60 * 60 * 1000))
    return end.toTimeString().substring(0, 8)
  }
}
