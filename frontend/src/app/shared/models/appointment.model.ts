export interface Appointment {
  id: number;
  patientId: number;
  doctorId: number;
  specialtyId: number;
  date: string;
  time: string;
  status: string;
}
