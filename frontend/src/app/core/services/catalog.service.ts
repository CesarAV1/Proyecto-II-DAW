<<<<<<< HEAD
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Specialty } from '../../shared/models/specialty.model';
import { Doctor } from '../../shared/models/doctor.model';
import { Schedule } from '../../shared/models/schedule.model';

@Injectable({
  providedIn: 'root'
})
export class CatalogService {
  private readonly apiUrl = 'http://localhost:8080/catalog';

  constructor(private http: HttpClient) { }

  // --- Métodos de Especialidades ---
  getSpecialties(): Observable<Specialty[]> {
    return this.http.get<Specialty[]>(`${this.apiUrl}/specialties`);
  }

  getSpecialtyById(specialtyId: number): Observable<Specialty> {
    return this.http.get<Specialty>(`${this.apiUrl}/specialties/${specialtyId}`);
  }

  /**
   * para crear una nueva especialidad en el backend.
   */
  createSpecialty(specialtyData: { name: string }): Observable<Specialty> {
    return this.http.post<Specialty>(`${this.apiUrl}/specialties`, specialtyData);
  }

  // para actualizar una especialidad existente
  updateSpecialty(specialtyId: number, specialtyData: { name: string }): Observable<Specialty> {
    return this.http.put<Specialty>(`${this.apiUrl}/specialties/${specialtyId}`, specialtyData);
  }

  /**
   * para eliminar una especialidad por su ID.
   */
  deleteSpecialty(specialtyId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/specialties/${specialtyId}`);
  }

  // --- Métodos de Médicos ---
  getDoctors(): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(`${this.apiUrl}/doctors`);
  }

  // para filtrar médicos por especialidad
  getDoctorsBySpecialtyId(specialtyId: number): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(`${this.apiUrl}/doctors/specialty/${specialtyId}`);
  }
  
  // para obtener un médico por su ID
  getDoctorById(doctorId: number): Observable<Doctor> {
    return this.http.get<Doctor>(`${this.apiUrl}/doctors/${doctorId}`);
  }
  
  // para obtener un médico por su email
  getDoctorByEmail(email: string): Observable<Doctor> {
    return this.http.get<Doctor>(`${this.apiUrl}/doctors/by-email/${email}`);
  }

  /**
   * para crear un nuevo médico en el backend.
   */
  createDoctor(doctorData: any): Observable<Doctor> {
    return this.http.post<Doctor>(`${this.apiUrl}/doctors`, doctorData);
  }

  /**
   * para actualizar un médico existente.
   */
  updateDoctor(doctorId: number, doctorData: any): Observable<Doctor> {
    return this.http.put<Doctor>(`${this.apiUrl}/doctors/${doctorId}`, doctorData);
  }

  /**
   * para eliminar un médico por su ID.
   */
  deleteDoctor(doctorId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/doctors/${doctorId}`);
  }

  // --- Métodos de Horarios ---
  getSchedulesByDoctorId(doctorId: number): Observable<Schedule[]> {
    return this.http.get<Schedule[]>(`${this.apiUrl}/schedules/doctor/${doctorId}`);
  }

  /**
   * para crear un nuevo horario en el backend.
   */
  createSchedule(scheduleData: any): Observable<Schedule> {
    return this.http.post<Schedule>(`${this.apiUrl}/schedules`, scheduleData);
  }

  /**
   * para eliminar un horario por su ID.
   */
  deleteSchedule(scheduleId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/schedules/${scheduleId}`);
  }
}
=======
import { Injectable } from "@angular/core"
import { HttpClient } from "@angular/common/http"
import type { Observable } from "rxjs"
import type { Doctor, Specialty, Schedule } from "../../shared/models/appointment.model"

@Injectable({
  providedIn: "root",
})
export class CatalogService {
  private readonly apiUrl = "http://localhost:8080"

  constructor(private http: HttpClient) {}

  getDoctors(): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(`${this.apiUrl}/doctors`)
  }

  getDoctorById(id: number): Observable<Doctor> {
    return this.http.get<Doctor>(`${this.apiUrl}/doctors/${id}`)
  }

  getDoctorsBySpecialty(specialtyId: number): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(`${this.apiUrl}/doctors/specialty/${specialtyId}`)
  }

  getSpecialties(): Observable<Specialty[]> {
    return this.http.get<Specialty[]>(`${this.apiUrl}/specialties`)
  }

  getSchedulesByDoctor(doctorId: number): Observable<Schedule[]> {
    return this.http.get<Schedule[]>(`${this.apiUrl}/schedules/doctor/${doctorId}`)
  }
}
>>>>>>> 13788e3262e1c74438983c5f6f2a85c6248e6562
