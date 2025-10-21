import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router'; 
import { HeaderComponent } from '../../../shared/components/header/header.component';

@Component({
  selector: 'app-doctor-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    RouterLink,         
    RouterLinkActive
  ],
  templateUrl: './doctor-layout.component.html',
  styleUrls: ['./doctor-layout.component.css']
})
export class DoctorLayoutComponent {

}