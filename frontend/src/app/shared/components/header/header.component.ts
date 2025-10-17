import { CommonModule } from '@angular/common';
import { Component, OnInit, ElementRef, HostListener } from '@angular/core'; 
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule, // Necesario para directivas como *ngIf
    RouterLink
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  
  isDropdownOpen = false;
  userName: string | null = null;

  constructor(
    private authService: AuthService,
    private router: Router,
    private eRef: ElementRef
  ) {}

  @HostListener('document:click', ['$event'])
  clickout(event: Event) {
    // Si el clic (event.target) NO está contenido dentro del elemento de este componente (this.eRef.nativeElement)
    // entonces, cierra el menú.
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.isDropdownOpen = false;
    }
  }

   ngOnInit(): void {
    const userDetails = this.authService.getUserDetails();
    if (userDetails && userDetails.firstName) {
      // Ahora leemos el campo 'firstName' que añadimos al token en el backend
      this.userName = userDetails.firstName; 
    } else if (userDetails) {
      // Si 'firstName' no estuviera, mostramos el email como respaldo
      this.userName = userDetails.sub;
    }
  }

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}