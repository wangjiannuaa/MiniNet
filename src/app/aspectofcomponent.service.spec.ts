import { TestBed } from '@angular/core/testing';
import { Aspectofcomponent } from './aspectofcomponent.service';

describe('Aspectofcomponent', () => {
  let service: Aspectofcomponent;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Aspectofcomponent);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
