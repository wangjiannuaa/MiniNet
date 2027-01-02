import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnimationElement } from './animation-element.component';

describe('AnimationElement', () => {
  let component: AnimationElement;
  let fixture: ComponentFixture<AnimationElement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AnimationElement],
    }).compileComponents();

    fixture = TestBed.createComponent(AnimationElement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
