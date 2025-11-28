import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeneficaryAccountComponent } from './beneficary-account.component';

describe('BeneficaryAccountComponent', () => {
  let component: BeneficaryAccountComponent;
  let fixture: ComponentFixture<BeneficaryAccountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeneficaryAccountComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BeneficaryAccountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
