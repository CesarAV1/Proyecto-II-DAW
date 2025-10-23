import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorAgenda } from './doctor-agenda.component';

describe('DoctorAgenda', () => {
  let component: DoctorAgenda;
  let fixture: ComponentFixture<DoctorAgenda>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoctorAgenda]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoctorAgenda);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
