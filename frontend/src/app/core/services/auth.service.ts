import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthResponse } from '../../shared/models/auth.model'; // Crearemos este modelo más tarde
import { jwtDecode } from 'jwt-decode';
import { PatientInfo } from '../../shared/models/patient-info.model';
import { User } from '../../shared/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly apiUrl = 'http://localhost:8080/auth'; // URL de nuestro API Gateway para la autenticación
  private readonly TOKEN_KEY = 'access_token';

  constructor(private http: HttpClient) { }

  /**
   * Enviamos las credenciales al backend para iniciar sesión.
   * @returns Un Observable con la respuesta del backend, que incluye el token.
   */
  login(credentials: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => this.saveToken(response.accessToken))
    );
  }

  /**
   * Enviamos los datos de un nuevo usuario para su registro.
   * @returns Un Observable con el usuario creado.
   */
  register(userData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData);
  }

  /**
   * Enviamos los datos de un nuevo médico para su registro. (Usado por ADMIN)
   */
  registerDoctor(doctorData: any): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/register/doctor`, doctorData);
  }

  /**
   * Obtenemos una lista de todos los usuarios del sistema (requiere rol ADMIN).
   */
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/users`);
  }

  /**
   * Cerramos la sesión del usuario eliminando el token.
   */
  logout(): void {
    this.removeToken();
  }

  /**
   * Guardamos el token JWT en el localStorage del navegador.
   * @param token El token JWT a guardar.
   */
  saveToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  /**
   * Obtenemos el token JWT del localStorage.
   * @returns El token JWT o null si no existe.
   */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * Eliminamos el token JWT del localStorage.
   */
  removeToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  /**
   * Verificamos si el usuario está autenticado (si existe un token).
   * @returns true si hay un token, false en caso contrario.
   */
  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  /**
   * Decodificamos el token JWT almacenado para obtener los detalles del usuario.
   * @returns El payload del token como un objeto, o null si no hay token.
   */
  getUserDetails(): any {
    const token = this.getToken();
    if (token) {
      try {
        return jwtDecode(token);
      } catch (error) {
        console.error("Error al decodificar el token:", error);
        return null;
      }
    }
    return null;
  }

  /**
   * Obtenemos los detalles de un usuario por su ID.
   * @returns Un Observable con los datos del usuario de tipo PatientInfo.
   */
  getUserById(id: number): Observable<PatientInfo> {
    return this.http.get<PatientInfo>(`${this.apiUrl}/users/${id}`);
  }

  updateUser(id: number, userData: { firstName: string, lastName: string, email: string }): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/users/${id}`, userData);
  }

  /**
   * actualizamos el estado (habilitado/deshabilitado) de un usuario por su ID.
   */
  updateUserStatus(id: number, status: { enabled: boolean }): Observable<User> {
    return this.http.patch<User>(`${this.apiUrl}/users/${id}/status`, status);
  }
}