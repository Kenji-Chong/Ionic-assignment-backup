import { TestBed } from '@angular/core/testing';
import { Photoserv } from './photoserv';

describe('Photoserv', () => {
  let service: Photoserv;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Photoserv);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
