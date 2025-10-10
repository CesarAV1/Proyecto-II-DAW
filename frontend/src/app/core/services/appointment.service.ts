<<<<<<< HEAD
import { HttpClient, HttpParams } from '@angular/common/http'; 
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Appointment } from '../../shared/models/appointment.model';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private readonly apiUrl = 'http://localhost:8080/appointments';

  constructor(private http: HttpClient) { }

  //Obtenemos todas las citas.
  getAppointmentsByPatientId(patientId: number): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.apiUrl}/patient/${patientId}`);
  }

  //Obtenemos las citas de un doctor para una fecha específica.
  getDoctorAppointmentsByDate(doctorId: number, date: string): Observable<Appointment[]> {
    const params = new HttpParams().set('date', date);
    return this.http.get<Appointment[]>(`${this.apiUrl}/doctor/${doctorId}/by-date`, { params });
  }

  //Obtenemos las citas de una fecha específica.
  getAppointmentsByDate(date: string): Observable<Appointment[]> {
    const params = new HttpParams().set('date', date);
    return this.http.get<Appointment[]>(`${this.apiUrl}/by-date`, { params });
  }

  //Creamos una nueva cita.
  createAppointment(appointmentData: any): Observable<Appointment> {
    return this.http.post<Appointment>(this.apiUrl, appointmentData);
  }

  //Actualizamos una cita existente.
  updateAppointment(appointment: Appointment): Observable<Appointment> {
    return this.http.put<Appointment>(`${this.apiUrl}/${appointment.id}`, appointment);
  }

  //Cancelamos una cita.
  cancelAppointment(appointmentId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${appointmentId}`);
  }

  //Obtenemos los horarios disponibles para un doctor en una fecha específica.
  getAvailableSlots(doctorId: number, date: string): Observable<string[]> {
    const params = new HttpParams()
      .set('doctorId', doctorId.toString())
      .set('date', date);
      
    return this.http.get<string[]>(`${this.apiUrl}/available-slots`, { params });
  }
}
=======
import { Injectable } from "@angular/core"
import { HttpClient } from "@angular/common/http"
import type { Observable } from "rxjs"
import type { Appointment } from "../../shared/models/appointment.model"

@Injectable({
  providedIn: "root",
})
export class AppointmentService {
  private readonly apiUrl = "http://localhost:8080/appointments"

  constructor(private http: HttpClient) {}

  getAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(this.apiUrl)
  }

  getAppointmentById(id: number): Observable<Appointment> {
    return this.http.get<Appointment>(`${this.apiUrl}/${id}`)
  }

  getAppointmentsByPatient(patientId: number): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.apiUrl}/patient/${patientId}`)
  }

  createAppointment(appointment: Appointment): Observable<Appointment> {
    return this.http.post<Appointment>(this.apiUrl, appointment)
  }

  updateAppointment(id: number, appointment: Appointment): Observable<Appointment> {
    return this.http.put<Appointment>(`${this.apiUrl}/${id}`, appointment)
  }

  deleteAppointment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
  }
}
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
