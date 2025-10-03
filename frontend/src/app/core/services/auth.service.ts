import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthResponse } from '../../shared/models/auth.model'; // Crearemos este modelo más tarde

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly apiUrl = 'http://localhost:8080/auth'; // URL de nuestro API Gateway para la autenticación
  private readonly TOKEN_KEY = 'access_token';

  constructor(private http: HttpClient) { }

  /**
   * Envía las credenciales al backend para iniciar sesión.
   * @param credentials Objeto con username y password.
   * @returns Un Observable con la respuesta del backend, que incluye el token.
   */
  login(credentials: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => this.saveToken(response.accessToken))
    );
  }

  /**
   * Envía los datos de un nuevo usuario para su registro.
   * @param userData Objeto con los datos del nuevo paciente.
   * @returns Un Observable con el usuario creado.
   */
  register(userData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData);
  }

  /**
   * Cierra la sesión del usuario eliminando el token.
   */
  logout(): void {
    this.removeToken();
  }

  /**
   * Guarda el token JWT en el localStorage del navegador.
   * @param token El token JWT a guardar.
   */
  saveToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  /**
   * Obtiene el token JWT del localStorage.
   * @returns El token JWT o null si no existe.
   */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * Elimina el token JWT del localStorage.
   */
  removeToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  /**
   * Verifica si el usuario está autenticado (si existe un token).
   * @returns true si hay un token, false en caso contrario.
   */
  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }
}
