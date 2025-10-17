import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AlertComponent } from './shared/components/alert/alert.component'; // 1. IMPORTAR

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AlertComponent], 
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend';
}