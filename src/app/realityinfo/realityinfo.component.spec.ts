import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Realityinfo } from './realityinfo.component';

describe('Realityinfo', () => {
  let component: Realityinfo;
  let fixture: ComponentFixture<Realityinfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Realityinfo],
    }).compileComponents();

    fixture = TestBed.createComponent(Realityinfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
