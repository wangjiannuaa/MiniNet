import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Chieftechniqueofficer } from './chieftechniqueofficer.component';

describe('Chieftechniqueofficer', () => {
  let component: Chieftechniqueofficer;
  let fixture: ComponentFixture<Chieftechniqueofficer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chieftechniqueofficer],
    }).compileComponents();

    fixture = TestBed.createComponent(Chieftechniqueofficer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
