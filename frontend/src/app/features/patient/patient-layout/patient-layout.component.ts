import { Component, type OnInit } from "@angular/core"
import { Router, RouterOutlet, RouterLink } from "@angular/router"
import { MatButtonModule } from "@angular/material/button"
import { MatIconModule } from "@angular/material/icon"
import { MatMenuModule } from "@angular/material/menu"
import { CommonModule } from "@angular/common"

@Component({
  selector: "app-patient-layout",
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, MatButtonModule, MatIconModule, MatMenuModule],
  templateUrl: "./patient-layout.component.html",
  styleUrl: "./patient-layout.component.css",
})
export class PatientLayoutComponent implements OnInit {
  userName = "Cesar"

  constructor(private router: Router) {}

  ngOnInit() {
    const user = localStorage.getItem("user")
    if (user) {
      const userData = JSON.parse(user)
      this.userName = userData.name || "Usuario"
    }
  }

  logout() {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    this.router.navigate(["/"])
  }
}
