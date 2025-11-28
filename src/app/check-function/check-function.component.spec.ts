import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckFunctionComponent } from './check-function.component';

describe('CheckFunctionComponent', () => {
  let component: CheckFunctionComponent;
  let fixture: ComponentFixture<CheckFunctionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckFunctionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CheckFunctionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
