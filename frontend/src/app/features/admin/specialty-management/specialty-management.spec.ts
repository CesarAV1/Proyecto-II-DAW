import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecialtyManagement } from './specialty-management';

describe('SpecialtyManagement', () => {
  let component: SpecialtyManagement;
  let fixture: ComponentFixture<SpecialtyManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpecialtyManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpecialtyManagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
