import { TestBed } from '@angular/core/testing';

import { Researcher } from './researcher';

describe('Researcher', () => {
  let service: Researcher;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Researcher);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
