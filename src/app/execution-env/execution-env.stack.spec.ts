import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExecutionEnv } from './execution-env.stack';

describe('ExecutionEnv', () => {
  let component: ExecutionEnv;
  let fixture: ComponentFixture<ExecutionEnv>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExecutionEnv],
    }).compileComponents();

    fixture = TestBed.createComponent(ExecutionEnv);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
