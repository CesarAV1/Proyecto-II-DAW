import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BehaviorSubject, Observable, switchMap } from 'rxjs';
import { CatalogService } from '../../../core/services/catalog.service';
import { AlertService } from '../../../core/services/alert.service';
import { Doctor } from '../../../shared/models/doctor.model';
import { Specialty } from '../../../shared/models/specialty.model';
import { ModalComponent } from '../../../shared/components/modal/modal.component';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-doctor-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ModalComponent],
  templateUrl: './doctor-management.component.html',
  styleUrls: ['./doctor-management.component.css']
})
export class DoctorManagementComponent implements OnInit {

  doctors$!: Observable<Doctor[]>;
  specialties$!: Observable<Specialty[]>;
  doctorForm!: FormGroup;
  editForm!: FormGroup;

  private refreshDoctors$ = new BehaviorSubject<void>(undefined);

  // Propiedades para el modal de edición
  isEditModalVisible = false;
  doctorToEdit: Doctor | null = null;

  // Propiedades para el modal de eliminación
  isDeleteModalVisible = false;
  doctorToDelete: Doctor | null = null;

  constructor(
    private catalogService: CatalogService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.doctorForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      specialtyId: ['', [Validators.required]]
    });

    this.editForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      specialtyId: ['', [Validators.required]]
    });

    this.specialties$ = this.catalogService.getSpecialties();

    this.doctors$ = this.refreshDoctors$.pipe(
      switchMap(() => this.catalogService.getDoctors())
    );
  }

  addDoctor(): void {
    if (this.doctorForm.invalid) {
      this.doctorForm.markAllAsTouched();
      return;
    }

    // --- CÓDIGO ACTIVADO ---
    this.authService.registerDoctor(this.doctorForm.value).subscribe({
      next: () => {
        this.alertService.success('Petición de registro de médico enviada exitosamente.');
        this.doctorForm.reset();
        // Forzamos la recarga de la lista de doctores.
        this.refreshDoctors$.next();
      },
      error: (err) => {
        this.alertService.error(err.error.message || 'Ocurrió un error al registrar al médico.');
      }
    });
  }

  openEditModal(doctor: Doctor): void {
    this.doctorToEdit = doctor;
    this.editForm.patchValue({
      firstName: doctor.firstName,
      lastName: doctor.lastName,
      email: doctor.email,
      specialtyId: doctor.specialty.id
    });
    this.isEditModalVisible = true;
  }

  closeEditModal(): void {
    this.isEditModalVisible = false;
    this.doctorToEdit = null;
    this.editForm.reset();
  }

  onUpdateDoctor(): void {
    if (this.editForm.invalid || !this.doctorToEdit) return;

    const updatedData = {
      ...this.editForm.value,
      specialty: { id: this.editForm.value.specialtyId }
    };
    delete updatedData.specialtyId;

    this.catalogService.updateDoctor(this.doctorToEdit.id, updatedData).subscribe({
      next: () => {
        this.alertService.success('Médico actualizado con éxito.');
        this.closeEditModal();
        this.refreshDoctors$.next();
      },
      error: (err) => this.alertService.error('Hubo un error al actualizar el médico.')
    });
  }

  openDeleteModal(doctor: Doctor): void {
    this.doctorToDelete = doctor;
    this.isDeleteModalVisible = true;
  }

  closeDeleteModal(): void {
    this.isDeleteModalVisible = false;
    this.doctorToDelete = null;
  }

  confirmDeletion(): void {
    if (!this.doctorToDelete) return;

    this.catalogService.deleteDoctor(this.doctorToDelete.id).subscribe({
      next: () => {
        this.alertService.success('Médico eliminado con éxito.');
        this.closeDeleteModal();
        this.refreshDoctors$.next();
      },
      error: (err) => {
        this.alertService.error('Hubo un error al eliminar el médico.');
        this.closeDeleteModal();
      }
    });
  }
}