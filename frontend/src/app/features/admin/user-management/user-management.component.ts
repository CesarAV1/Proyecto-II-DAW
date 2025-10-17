import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BehaviorSubject, Observable, combineLatest, map, startWith, switchMap } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { AlertService } from '../../../core/services/alert.service';
import { User } from '../../../shared/models/user.model';
import { Role } from '../../../shared/models/role.model';
import { ModalComponent } from '../../../shared/components/modal/modal.component';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ModalComponent],
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.css']
})
export class UserManagementComponent implements OnInit {

  users$!: Observable<User[]>;
  filterForm!: FormGroup;
  editForm!: FormGroup;

  private refreshUsers$ = new BehaviorSubject<void>(undefined);

  // Propiedades para el modal de edición
  isEditModalVisible = false;
  userToEdit: User | null = null;

  // Propiedades para el modal de desactivación
  isDeleteModalVisible = false;
  userToDeactivate: User | null = null;

  constructor(
    private authService: AuthService,
    private alertService: AlertService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.filterForm = this.fb.group({
      searchTerm: [''],
      role: ['']
    });

    // Formulario para el modal de edición
    this.editForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]]
    });

    // Observable para la lista de usuarios con filtros
    const initialUsers$ = this.refreshUsers$.pipe(
      switchMap(() => this.authService.getUsers())
    );
    
    const searchTerm$ = this.filterForm.get('searchTerm')!.valueChanges.pipe(startWith(''));
    const role$ = this.filterForm.get('role')!.valueChanges.pipe(startWith(''));

    this.users$ = combineLatest([initialUsers$, searchTerm$, role$]).pipe(
      map(([users, searchTerm, role]) => {
        let filteredUsers = users;
        if (searchTerm) {
          filteredUsers = filteredUsers.filter(user =>
            user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())
          );
        }
        if (role) {
          filteredUsers = filteredUsers.filter(user =>
            user.roles.some(userRole => userRole.name === role)
          );
        }
        return filteredUsers;
      })
    );
  }

  // --- EDICIÓN ---
  openEditModal(user: User): void {
    this.userToEdit = user;
    this.editForm.patchValue({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email
    });
    this.isEditModalVisible = true;
  }

  closeEditModal(): void {
    this.isEditModalVisible = false;
    this.userToEdit = null;
    this.editForm.reset();
  }

  onUpdateUser(): void {
    if (this.editForm.invalid || !this.userToEdit) return;

    const updatedData = {
      firstName: this.editForm.value.firstName,
      lastName: this.editForm.value.lastName,
      email: this.editForm.value.email
    };

    this.authService.updateUser(this.userToEdit.id, updatedData).subscribe({
      next: () => {
        this.alertService.success('Usuario actualizado con éxito.');
        this.closeEditModal();
        this.refreshUsers$.next(); // para refrescar la tabla
      },
      error: (err) => this.alertService.error('Hubo un error al actualizar el usuario.')
    });
  }

  // ---  DESACTIVACIÓN ---
  openDeleteModal(user: User): void {
    this.userToDeactivate = user;
    this.isDeleteModalVisible = true;
  }

  closeDeleteModal(): void {
    this.isDeleteModalVisible = false;
    this.userToDeactivate = null;
  }

  confirmDeactivation(): void {
    if (!this.userToDeactivate) return;

    const newStatus = !this.userToDeactivate.enabled; // Invertir el estado actual

    this.authService.updateUserStatus(this.userToDeactivate.id, { enabled: newStatus }).subscribe({
      next: () => {
        this.alertService.success(`Usuario ${newStatus ? 'activado' : 'desactivado'} con éxito.`);
        this.closeDeleteModal();
        this.refreshUsers$.next();
      },
      error: (err) => {
        this.alertService.error('Hubo un error al cambiar el estado del usuario.');
        this.closeDeleteModal();
      }
    });
  }

  formatRoles(roles: Role[]): string {
    if (!roles || roles.length === 0) return 'N/A';
    return roles.map(role => role.name.replace('ROLE_', '')).join(', ');
  }

  getAvatarColor(id: number): string {
    const palette = [
      '#4dabf7', '#69db7c', '#ffd43b', '#ffa94d', '#b197fc', '#63e6be', '#ff8787', '#74c0fc'
    ];
    if (id === null || id === undefined) return palette[0];
    return palette[Math.abs(id) % palette.length];
  }
}