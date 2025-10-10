import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BehaviorSubject, Observable, switchMap } from 'rxjs';
import { CatalogService } from '../../../core/services/catalog.service';
import { AlertService } from '../../../core/services/alert.service';
import { Specialty } from '../../../shared/models/specialty.model';
import { ModalComponent } from '../../../shared/components/modal/modal.component';

@Component({
  selector: 'app-specialty-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ModalComponent],
  templateUrl: './specialty-management.component.html',
  styleUrls: ['./specialty-management.component.css']
})
export class SpecialtyManagementComponent implements OnInit {

  specialties$!: Observable<Specialty[]>;
  specialtyForm!: FormGroup;
  editForm!: FormGroup;
  private refreshSpecialties$ = new BehaviorSubject<void>(undefined);

  // para el modal de edición
  isEditModalVisible = false;
  specialtyToEdit: Specialty | null = null;

  // para el modal de eliminación
  isDeleteModalVisible = false;
  specialtyToDelete: Specialty | null = null;

  constructor(
    private catalogService: CatalogService,
    private alertService: AlertService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    // Inicializar el formulario para añadir especialidad
    this.specialtyForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]]
    });

    //formulario para editar especialidad
    this.editForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]]
    });

    // Configurar el observable para que cargue y refresque la lista
    this.specialties$ = this.refreshSpecialties$.pipe(
      switchMap(() => this.catalogService.getSpecialties())
    );
  }

  // para añadir una nueva especialidad
  addSpecialty(): void {
    if (this.specialtyForm.invalid) {
      return;
    }

    const specialtyData = {
      name: this.specialtyForm.value.name
    };

    this.catalogService.createSpecialty(specialtyData).subscribe({
      next: () => {
        this.alertService.success('Especialidad añadida con éxito.');
        this.specialtyForm.reset(); // Limpiar el formulario
        this.refreshSpecialties$.next(); // Refrescar la lista
      },
      error: (err) => {
        console.error('Error al añadir especialidad:', err);
        this.alertService.error('Hubo un error al añadir la especialidad.');
      }
    });
  }

  // para eliminar una especialidad
  deleteSpecialty(specialtyId: number): void {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta especialidad?')) {
      this.catalogService.deleteSpecialty(specialtyId).subscribe({
        next: () => {
          this.alertService.success('Especialidad eliminada con éxito.');
          this.refreshSpecialties$.next(); // Refrescar la lista
        },
        error: (err) => {
          console.error('Error al eliminar especialidad:', err);
          this.alertService.error('Hubo un error al eliminar la especialidad.');
        }
      });
    }
  }

  // para abrir el modal de edición y cargar los datos de la especialidad
  openEditModal(specialty: Specialty): void {
    this.specialtyToEdit = specialty;
    this.editForm.patchValue({ name: specialty.name }); // Poner el nombre actual en el formulario
    this.isEditModalVisible = true;
  }

  closeEditModal(): void {
    this.isEditModalVisible = false;
    this.specialtyToEdit = null;
    this.editForm.reset();
  }

  onUpdateSpecialty(): void {
    if (this.editForm.invalid || !this.specialtyToEdit) return;

    const updatedData = { name: this.editForm.value.name };

    this.catalogService.updateSpecialty(this.specialtyToEdit.id, updatedData).subscribe({
      next: () => {
        this.alertService.success('Especialidad actualizada con éxito.');
        this.closeEditModal();
        this.refreshSpecialties$.next();
      },
      error: (err) => this.alertService.error('Hubo un error al actualizar la especialidad.')
    });
  }

  // para eliminar una especialidad con confirmación en modal
  openDeleteModal(specialty: Specialty): void {
    this.specialtyToDelete = specialty;
    this.isDeleteModalVisible = true;
  }

  closeDeleteModal(): void {
    this.isDeleteModalVisible = false;
    this.specialtyToDelete = null;
  }

  confirmDeletion(): void {
    if (!this.specialtyToDelete) return;

    this.catalogService.deleteSpecialty(this.specialtyToDelete.id).subscribe({
      next: () => {
        this.alertService.success('Especialidad eliminada con éxito.');
        this.closeDeleteModal();
        this.refreshSpecialties$.next();
      },
      error: (err) => {
        this.alertService.error('Hubo un error al eliminar la especialidad.');
        this.closeDeleteModal();
      }
    });
  }
}

