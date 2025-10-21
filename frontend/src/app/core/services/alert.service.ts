import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

export type AlertType = 'success' | 'error' | 'info';

export interface Alert {
  message: string;
  type: AlertType;
}

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  private alertSubject = new Subject<Alert | null>();

  public alert$ = this.alertSubject.asObservable();

  constructor() { }

  /**
   *  alerta de tipo 'success'.
   */
  success(message: string): void {
    this.alertSubject.next({ message, type: 'success' });
  }

  /**
   *  alerta de tipo 'error'.
   */
  error(message: string): void {
    this.alertSubject.next({ message, type: 'error' });
  }

  /**
   *  valor nulo para limpiar/ocultar la alerta actual.
   */
  clear(): void {
    this.alertSubject.next(null);
  }
}