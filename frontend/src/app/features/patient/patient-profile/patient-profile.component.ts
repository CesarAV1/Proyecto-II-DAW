import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { AuthService } from "../../../core/services/auth.service"
import { MatSnackBar, MatSnackBarModule } from "@angular/material/snack-bar"

interface PatientProfile {
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  gender: string
  bloodType: string
  address: string
  city: string
  state: string
  zipCode: string
  emergencyContactName: string
  emergencyContactPhone: string
  emergencyContactRelation: string
  allergies: string
  chronicConditions: string
  currentMedications: string
}

@Component({
  selector: "app-patient-profile",
  standalone: true,
  imports: [CommonModule, FormsModule, MatSnackBarModule],
  templateUrl: "./patient-profile.component.html",
  styleUrl: "./patient-profile.component.css",
})
export class PatientProfileComponent implements OnInit {
  isEditing = false
  profile: PatientProfile = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    bloodType: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    emergencyContactRelation: "",
    allergies: "",
    chronicConditions: "",
    currentMedications: "",
  }

  originalProfile: PatientProfile = { ...this.profile }

  constructor(
    private authService: AuthService,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.loadProfile()
  }

  loadProfile(): void {
    const userDetails = this.authService.getUserDetails()
    if (userDetails) {
      this.profile.firstName = userDetails.firstName || ""
      this.profile.lastName = userDetails.lastName || ""
      this.profile.email = userDetails.sub || ""

      this.originalProfile = { ...this.profile }
    }
  }

  toggleEdit(): void {
    if (this.isEditing) {
      this.profile = { ...this.originalProfile }
    }
    this.isEditing = !this.isEditing
  }

  saveProfile(): void {
    if (
      !this.profile.phone ||
      !this.profile.dateOfBirth ||
      !this.profile.gender ||
      !this.profile.bloodType ||
      !this.profile.address ||
      !this.profile.city ||
      !this.profile.emergencyContactName ||
      !this.profile.emergencyContactPhone
    ) {
      this.snackBar.open("Por favor completa todos los campos obligatorios", "Cerrar", {
        duration: 3000,
        horizontalPosition: "end",
        verticalPosition: "top",
        panelClass: ["error-snackbar"],
      })
      return
    }

    this.originalProfile = { ...this.profile }
    this.isEditing = false

    this.snackBar.open("Perfil actualizado exitosamente", "Cerrar", {
      duration: 3000,
      horizontalPosition: "end",
      verticalPosition: "top",
      panelClass: ["success-snackbar"],
    })
  }
}
