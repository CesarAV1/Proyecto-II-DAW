export interface Appointment {
<<<<<<< HEAD
  id: number;
  patientId: number;
  doctorId: number;
  specialtyId: number;
  date: string; //  formato 'YYYY-MM-DD'
  time: string; //  formato 'HH:MM:SS'
  status: string; // 'PENDIENTE', 'CONFIRMADA', etc.
}
=======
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
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
