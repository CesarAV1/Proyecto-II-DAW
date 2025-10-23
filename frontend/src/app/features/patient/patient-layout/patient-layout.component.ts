import { Component, type OnInit } from "@angular/core"
import { Router, RouterOutlet, RouterLink } from "@angular/router"
import { MatButtonModule } from "@angular/material/button"
import { MatIconModule } from "@angular/material/icon"
import { MatMenuModule } from "@angular/material/menu"
import { CommonModule } from "@angular/common"
import { AuthService } from "../../../core/services/auth.service"

@Component({
  selector: "app-patient-layout",
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, MatButtonModule, MatIconModule, MatMenuModule],
  templateUrl: "./patient-layout.component.html",
  styleUrl: "./patient-layout.component.css",
})
export class PatientLayoutComponent implements OnInit {
  userName: string | null = null

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    const userDetails = this.authService.getUserDetails()
    if (userDetails && userDetails.firstName) {
      this.userName = userDetails.firstName
    } else if (userDetails) {
      this.userName = userDetails.sub
    }
  }

  logout() {
    this.authService.logout()
    this.router.navigate(['/'])
  }

  goToHome() {
    this.router.navigate(['/'])
  }
}
