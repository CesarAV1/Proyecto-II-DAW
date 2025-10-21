import { CommonModule } from "@angular/common"
import { Component, type OnInit, ChangeDetectionStrategy } from "@angular/core"
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms"
import { BehaviorSubject, type Observable, switchMap, finalize } from "rxjs"
import { CatalogService } from "../../../core/services/catalog.service"
import { AlertService } from "../../../core/services/alert.service"
import type { Specialty } from "../../../shared/models/specialty.model"
import { ModalComponent } from "../../../shared/components/modal/modal.component"

@Component({
  selector: "app-specialty-management",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ModalComponent],
  templateUrl: "./specialty-management.component.html",
  styleUrls: ["./specialty-management.component.css"],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpecialtyManagementComponent implements OnInit {
  specialties$!: Observable<Specialty[]>
  specialtyForm!: FormGroup
  editForm!: FormGroup
  private refreshSpecialties$ = new BehaviorSubject<void>(undefined)

  isLoading = false
  isEditLoading = false

  isEditModalVisible = false
  specialtyToEdit: Specialty | null = null

  isDeleteModalVisible = false
  specialtyToDelete: Specialty | null = null

  constructor(
    private catalogService: CatalogService,
    private alertService: AlertService,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    this.specialtyForm = this.fb.group({
      name: ["", [Validators.required, Validators.minLength(3)]],
    })

    this.editForm = this.fb.group({
      name: ["", [Validators.required, Validators.minLength(3)]],
    })

    this.specialties$ = this.refreshSpecialties$.pipe(switchMap(() => this.catalogService.getSpecialties()))
  }

  addSpecialty(): void {
    if (this.specialtyForm.invalid) {
      return
    }

    this.isLoading = true
    const specialtyData = { name: this.specialtyForm.value.name }

    this.catalogService
      .createSpecialty(specialtyData)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: () => {
          this.alertService.success("Especialidad añadida con éxito.")
          this.specialtyForm.reset()
          this.refreshSpecialties$.next()
        },
        error: (err) => {
          this.alertService.error("Error al añadir especialidad.")
        },
      })
  }

  openEditModal(specialty: Specialty): void {
    this.specialtyToEdit = specialty
    this.editForm.patchValue({ name: specialty.name })
    this.isEditModalVisible = true
  }

  closeEditModal(): void {
    this.isEditModalVisible = false
    this.specialtyToEdit = null
    this.editForm.reset()
  }

  onUpdateSpecialty(): void {
    if (this.editForm.invalid || !this.specialtyToEdit) return

    this.isEditLoading = true
    const updatedData = { name: this.editForm.value.name }

    this.catalogService
      .updateSpecialty(this.specialtyToEdit.id, updatedData)
      .pipe(finalize(() => (this.isEditLoading = false)))
      .subscribe({
        next: () => {
          this.alertService.success("Especialidad actualizada con éxito.")
          this.closeEditModal()
          this.refreshSpecialties$.next()
        },
        error: (err) => this.alertService.error("Error al actualizar especialidad."),
      })
  }

  openDeleteModal(specialty: Specialty): void {
    this.specialtyToDelete = specialty
    this.isDeleteModalVisible = true
  }

  closeDeleteModal(): void {
    this.isDeleteModalVisible = false
    this.specialtyToDelete = null
  }

  confirmDeletion(): void {
    if (!this.specialtyToDelete) return

    this.isEditLoading = true
    this.catalogService
      .deleteSpecialty(this.specialtyToDelete.id)
      .pipe(finalize(() => (this.isEditLoading = false)))
      .subscribe({
        next: () => {
          this.alertService.success("Especialidad eliminada con éxito.")
          this.closeDeleteModal()
          this.refreshSpecialties$.next()
        },
        error: (err) => {
          this.alertService.error("Error al eliminar especialidad.")
          this.closeDeleteModal()
        },
      })
  }
}
