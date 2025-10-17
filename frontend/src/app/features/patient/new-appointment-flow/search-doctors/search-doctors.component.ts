import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Doctor } from '../../../../shared/models/doctor.model';
import { Specialty } from '../../../../shared/models/specialty.model';
import { CatalogService } from '../../../../core/services/catalog.service';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';


@Component({
  selector: 'app-search-doctors',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    ModalComponent
  ],
  templateUrl: './search-doctors.component.html',
  styleUrls: ['./search-doctors.component.css']
})
export class SearchDoctorsComponent implements OnInit {

  specialties$!: Observable<Specialty[]>;
  doctors$!: Observable<Doctor[]>;
  enrichedAppointments$!: Observable<any[]>;
  filterForm!: FormGroup;
  
  // Modal properties
  isDetailsModalVisible = false;
  isCancelModalVisible = false;
  selectedAppointmentForModal: any = null;

  constructor(private catalogService: CatalogService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    // Inicializar el formulario de filtros
    this.filterForm = this.fb.group({
      doctorName: [''],
      specialty: ['']
    });

    this.loadInitialData();
    this.setupFilterListeners();
  }

  loadInitialData(): void {
    this.specialties$ = this.catalogService.getSpecialties();
    this.doctors$ = this.catalogService.getDoctors();
    // Inicializar con datos vacíos para evitar errores
    this.enrichedAppointments$ = of([]);
  }

  setupFilterListeners(): void {
    // Escuchar cambios solo en el desplegable de especialidad
    this.filterForm.get('specialty')?.valueChanges.subscribe(specialtyId => {
      if (specialtyId) {
        // Si se selecciona una especialidad, llamar al método de filtrado
        this.doctors$ = this.catalogService.getDoctorsBySpecialtyId(Number(specialtyId));
      } else {
        // Si se selecciona "Todas", volver a cargar todos los doctores
        this.doctors$ = this.catalogService.getDoctors();
      }
    });

    // La lógica para el filtro por nombre se puede añadir aquí despues
  }

  // Modal methods
  openDetailsModal(item: any): void {
    this.selectedAppointmentForModal = item;
    this.isDetailsModalVisible = true;
  }

  closeDetailsModal(): void {
    this.isDetailsModalVisible = false;
    this.selectedAppointmentForModal = null;
  }

  openCancelModal(appointmentId: number): void {
    this.isCancelModalVisible = true;
  }

  closeCancelModal(): void {
    this.isCancelModalVisible = false;
  }

  confirmCancellation(): void {
    // Implementar lógica de cancelación
    this.closeCancelModal();
  }
}