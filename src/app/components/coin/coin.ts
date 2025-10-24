import { Component, inject, OnInit, input } from '@angular/core';
import {
  CoinFlipState,
  CoinStateService,
} from '../../services/coin/coin-state.service';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-coin',
  imports: [CommonModule],
  templateUrl: './coin.html',
  styleUrl: './coin.scss',
})
export class Coin implements OnInit {
  readonly isFlipping = input<boolean>();
  coinState$: Observable<CoinFlipState> | null = null;

  coinStateService = inject(CoinStateService);
  ngOnInit(): void {
    this.coinState$ = this.coinStateService.coinState$;
  }
}
