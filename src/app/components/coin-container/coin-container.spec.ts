import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoinContainer } from './coin-container';

describe('CoinContainer', () => {
  let component: CoinContainer;
  let fixture: ComponentFixture<CoinContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoinContainer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoinContainer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
