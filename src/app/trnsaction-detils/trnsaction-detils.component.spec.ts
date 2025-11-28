import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrnsactionDetilsComponent } from './trnsaction-detils.component';

describe('TrnsactionDetilsComponent', () => {
  let component: TrnsactionDetilsComponent;
  let fixture: ComponentFixture<TrnsactionDetilsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrnsactionDetilsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrnsactionDetilsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
