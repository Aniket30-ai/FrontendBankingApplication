import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankAccountRequestComponent } from './bank-account-request.component';

describe('BankAccountRequestComponent', () => {
  let component: BankAccountRequestComponent;
  let fixture: ComponentFixture<BankAccountRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankAccountRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankAccountRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
