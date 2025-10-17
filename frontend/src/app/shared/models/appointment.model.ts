export interface Appointment {
  id: number;
  patientId: number;
  doctorId: number;
  specialtyId: number;
  date: string; //  formato 'YYYY-MM-DD'
  time: string; //  formato 'HH:MM:SS'
  status: string; // 'PENDIENTE', 'CONFIRMADA', etc.
}