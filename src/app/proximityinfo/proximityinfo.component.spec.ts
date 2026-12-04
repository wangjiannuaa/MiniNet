import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Proximityinfo } from './proximityinfo.component';

describe('Proximityinfo', () => {
  let component: Proximityinfo;
  let fixture: ComponentFixture<Proximityinfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Proximityinfo],
    }).compileComponents();

    fixture = TestBed.createComponent(Proximityinfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
