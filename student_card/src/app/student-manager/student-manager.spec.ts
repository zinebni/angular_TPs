import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentManager } from './student-manager';

describe('StudentManager', () => {
  let component: StudentManager;
  let fixture: ComponentFixture<StudentManager>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentManager]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentManager);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
