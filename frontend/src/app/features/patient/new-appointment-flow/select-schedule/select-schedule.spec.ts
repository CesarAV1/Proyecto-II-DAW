import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectSchedule } from './select-schedule.component';

describe('SelectSchedule', () => {
  let component: SelectSchedule;
  let fixture: ComponentFixture<SelectSchedule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectSchedule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectSchedule);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
