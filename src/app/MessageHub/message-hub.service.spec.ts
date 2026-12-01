import { TestBed } from '@angular/core/testing';
import { MessageHub } from './message-hub.service';

describe('MessageHub', () => {
  let service: MessageHub;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MessageHub);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
