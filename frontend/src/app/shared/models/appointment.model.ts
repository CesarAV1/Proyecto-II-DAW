export interface Appointment {
  id?: number
  patientId: number
  doctorId: number
  specialtyId: number
  date: string
  time: string
  status: string
}

export interface Doctor {
  id: number
  firstName: string
  lastName: string
  specialty: Specialty
}

export interface Specialty {
  id: number
  name: string
}

export interface Schedule {
  id: number
  dayOfWeek: number
  startTime: string
  endTime: string
  doctor?: Doctor
}
