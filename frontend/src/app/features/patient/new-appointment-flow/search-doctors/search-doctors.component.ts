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

  // Modal properties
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
    // Inicializar el formulario de filtros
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
          
          // Filtrar solo citas futuras y pendientes/confirmadas
          const today = new Date()
          today.setHours(0, 0, 0, 0)
          
          const futureAppointments = appointments.filter(app => {
            const appointmentDate = new Date(app.date)
            const isFuture = appointmentDate >= today
            const isActive = app.status === 'PENDIENTE' || app.status === 'CONFIRMADA'
            return isFuture && isActive
          })
          
          // Ordenar por fecha y hora (más próximas primero)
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
    // Cargar horarios del doctor al seleccionarlo
    this.loadDoctorSchedules(doctorId)
    // Solo avanzar al siguiente paso si hay horarios disponibles
    // El avance se manejará en loadDoctorSchedules
  }

  onDateChange(event: any): void {
    const date = event.target.value
    this.selectedDate = date
    this.appointmentForm.patchValue({ date })
    // Filtrar horarios del doctor según el día seleccionado
    this.filterDoctorSchedulesByDate(date)
  }

  loadDoctorSchedules(doctorId: number): void {
    this.isLoadingSlots = true
    this.catalogService.getSchedulesByDoctorId(doctorId).subscribe({
      next: (schedules: Schedule[]) => {
        if (schedules.length === 0) {
          this.alertService.error("Este doctor aún no ha registrado sus horarios de atención. Por favor selecciona otro doctor o vuelve más tarde.")
          this.isLoadingSlots = false
          // Volver al paso anterior para seleccionar otro doctor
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
        // Avanzar al siguiente paso solo si hay horarios
        this.currentStep = 3
      },
      error: () => {
        this.alertService.error("Error al cargar horarios del doctor")
        this.isLoadingSlots = false
        // Volver al paso anterior en caso de error
        this.currentStep = 2
      },
    })
  }

  filterDoctorSchedulesByDate(date: string): void {
    if (!date) return
    
    // Parsear la fecha correctamente para evitar problemas de zona horaria
    const [year, month, day] = date.split('-').map(Number)
    const selectedDate = new Date(year, month - 1, day) // month - 1 porque Date usa 0-11 para meses
    const dayOfWeek = selectedDate.getDay() // 0 = Domingo, 1 = Lunes, etc.
    // Convertir a formato del backend (1 = Lunes, 7 = Domingo)
    const backendDayOfWeek = dayOfWeek === 0 ? 7 : dayOfWeek
    
    // Filtrar horarios que coincidan con el día seleccionado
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

    // Generar horarios disponibles basados en los horarios del doctor
    this.generateAvailableTimeSlots()
  }

  generateAvailableTimeSlots(): void {
    this.availableTimeSlots = []
    
    // Generar horarios de 30 minutos dentro del rango del doctor
    this.selectedDoctorSchedules.forEach(schedule => {
      const startTime = this.parseTime(schedule.startTime)
      const endTime = this.parseTime(schedule.endTime)
      
      // Generar slots de 30 minutos desde la hora de inicio hasta la hora de fin
      let currentTime = new Date(startTime)
      
      while (currentTime < endTime) {
        const timeString = currentTime.toTimeString().substring(0, 5) // HH:MM
        this.availableTimeSlots.push({
          time: timeString,
          available: true
        })
        
        // Agregar 30 minutos
        currentTime.setMinutes(currentTime.getMinutes() + 30)
      }
    })

    // Verificar si hay horarios disponibles
    if (this.availableTimeSlots.length === 0) {
      this.alertService.error("No hay horarios disponibles para este día. Por favor selecciona otro día.")
    }
  }

  parseTime(timeString: string): Date {
    // Convertir string "HH:MM:SS" o "HH:MM" a Date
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
      // Obtener el patientId del usuario autenticado
      const userDetails = this.authService.getUserDetails()
      if (!userDetails || !userDetails.sub) {
        this.alertService.error("No se pudo obtener la información del usuario")
        return
      }

      // Preparar los datos de la cita incluyendo el patientId
      const formData = this.appointmentForm.value
      const appointmentData = {
        patientId: userDetails.userId, // Usar userId en lugar de sub
        doctorId: parseInt(formData.doctorId), // Convertir a número
        specialtyId: parseInt(formData.specialtyId), // Convertir a número
        date: formData.date, // Ya está en formato YYYY-MM-DD
        time: formData.time + ":00", // Agregar segundos para formato HH:MM:SS
        status: "PENDIENTE" // Estado por defecto
      }

      // Log para debugging (remover en producción)
      console.log("Datos a enviar al backend:", appointmentData)

      this.appointmentService.createAppointment(appointmentData).subscribe({
        next: () => {
          this.alertService.success("Cita agendada exitosamente")
          this.closeAppointmentModal()
          // Refrescar la lista de citas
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

  // Modal methods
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
          this.loadPatientAppointments() // Refrescar la lista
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
    // Si no hay endTime, asumir que el doctor atiende por 4 horas
    const start = new Date(`1970-01-01T${startTime}`)
    const end = new Date(start.getTime() + (4 * 60 * 60 * 1000)) // 4 horas después
    return end.toTimeString().substring(0, 8) // HH:MM:SS
  }
}
