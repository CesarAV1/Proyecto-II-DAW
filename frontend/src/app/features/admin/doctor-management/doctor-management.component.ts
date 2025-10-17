import { CommonModule } from "@angular/common"
import { Component, type OnInit, ChangeDetectionStrategy } from "@angular/core"
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms"
import { BehaviorSubject, type Observable, switchMap, finalize } from "rxjs"
import { CatalogService } from "../../../core/services/catalog.service"
import { AlertService } from "../../../core/services/alert.service"
import type { Doctor } from "../../../shared/models/doctor.model"
import type { Specialty } from "../../../shared/models/specialty.model"
import { ModalComponent } from "../../../shared/components/modal/modal.component"
import { AuthService } from "../../../core/services/auth.service"

@Component({
  selector: "app-doctor-management",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ModalComponent],
  templateUrl: "./doctor-management.component.html",
  styleUrls: ["./doctor-management.component.css"],
  changeDetection: ChangeDetectionStrategy.Default,
})
export class DoctorManagementComponent implements OnInit {
  doctors$!: Observable<Doctor[]>
  specialties$!: Observable<Specialty[]>
  doctorForm!: FormGroup
  editForm!: FormGroup

  private refreshDoctors$ = new BehaviorSubject<void>(undefined)

  isLoading = false
  isEditLoading = false

  isEditModalVisible = false
  doctorToEdit: Doctor | null = null

  isDeleteModalVisible = false
  doctorToDelete: Doctor | null = null

  constructor(
    private catalogService: CatalogService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.doctorForm = this.fb.group({
      firstName: ["", [Validators.required]],
      lastName: ["", [Validators.required]],
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.minLength(6)]],
      specialtyId: ["", [Validators.required]],
    })

    this.editForm = this.fb.group({
      firstName: ["", [Validators.required]],
      lastName: ["", [Validators.required]],
      email: ["", [Validators.required, Validators.email]],
      specialtyId: ["", [Validators.required]],
    })

    this.specialties$ = this.catalogService.getSpecialties()

    this.doctors$ = this.refreshDoctors$.pipe(switchMap(() => this.catalogService.getDoctors()))
  }

  addDoctor(): void {
    if (this.doctorForm.invalid) {
      this.doctorForm.markAllAsTouched()
      return
    }

    this.isLoading = true
    this.authService
      .registerDoctor(this.doctorForm.value)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: () => {
          this.alertService.success("Médico registrado exitosamente.")
          // Recargar la página para mostrar los cambios
          setTimeout(() => {
            window.location.reload()
          }, 1000)
        },
        error: (err) => {
          this.alertService.error(err.error.message || "Error al registrar médico.")
        },
      })
  }

  openEditModal(doctor: Doctor): void {
    this.doctorToEdit = doctor
    this.editForm.patchValue({
      firstName: doctor.firstName,
      lastName: doctor.lastName,
      email: doctor.email,
      specialtyId: doctor.specialty.id,
    })
    this.isEditModalVisible = true
  }

  closeEditModal(): void {
    this.isEditModalVisible = false
    this.doctorToEdit = null
    this.editForm.reset()
  }

  onUpdateDoctor(): void {
    if (this.editForm.invalid || !this.doctorToEdit) return

    this.isEditLoading = true
    const updatedData = {
      ...this.editForm.value,
      specialty: { id: this.editForm.value.specialtyId },
    }
    delete updatedData.specialtyId

    this.catalogService
      .updateDoctor(this.doctorToEdit.id, updatedData)
      .pipe(finalize(() => (this.isEditLoading = false)))
      .subscribe({
        next: () => {
          this.alertService.success("Médico actualizado con éxito.")
          this.closeEditModal()
          // Recargar la página para mostrar los cambios
          setTimeout(() => {
            window.location.reload()
          }, 1000)
        },
        error: (err) => this.alertService.error("Error al actualizar médico."),
      })
  }

  openDeleteModal(doctor: Doctor): void {
    this.doctorToDelete = doctor
    this.isDeleteModalVisible = true
  }

  closeDeleteModal(): void {
    this.isDeleteModalVisible = false
    this.doctorToDelete = null
  }

  confirmDeletion(): void {
    if (!this.doctorToDelete) return

    this.isEditLoading = true
    this.catalogService
      .deleteDoctor(this.doctorToDelete.id)
      .pipe(finalize(() => (this.isEditLoading = false)))
      .subscribe({
        next: () => {
          this.alertService.success("Médico eliminado con éxito.")
          this.closeDeleteModal()
          // Recargar la página para mostrar los cambios
          setTimeout(() => {
            window.location.reload()
          }, 1000)
        },
        error: (err) => {
          this.alertService.error("Error al eliminar médico.")
          this.closeDeleteModal()
        },
      })
  }

  getAvatarColor(id: number): string {
    const palette = [
      "#4dabf7", // blue
      "#69db7c", // green
      "#ffd43b", // yellow
      "#ffa94d", // orange
      "#b197fc", // purple
      "#63e6be", // teal
      "#ff8787", // red
      "#74c0fc", // light blue
    ]
    if (id === null || id === undefined) return palette[0]
    return palette[Math.abs(id) % palette.length]
  }
}
