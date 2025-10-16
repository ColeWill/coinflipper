import { TestBed } from '@angular/core/testing';

import { CoinStateService } from './coin-state.service';

describe('CoinStateService', () => {
  let service: CoinStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CoinStateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
