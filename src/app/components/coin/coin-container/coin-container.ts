import { Component, inject, OnInit } from '@angular/core';
import { Coin } from '../coin';
import { CoinStateService, FlipHistory } from '../coin-state.service';
import { map, Observable, take } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-coin-container',
  imports: [Coin, CommonModule],
  templateUrl: './coin-container.html',
  styleUrl: './coin-container.scss',
})
export class CoinContainer implements OnInit {
  coinStateService = inject(CoinStateService);
  coinFlipHistory$!: Observable<FlipHistory[]>;
  last10Items$!: Observable<FlipHistory[]>;

  ngOnInit(): void {
    this.coinFlipHistory$ = this.coinStateService.flipHistory$.pipe(
      map((flipArray) => [...flipArray].reverse())
    );

    this.last10Items$ = this.coinFlipHistory$.pipe(take(10));
  }

  flipCoin() {
    this.coinStateService.flipCoin();
  }

  onWinCheckboxChange(event: Event, timestamp: number) {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.coinStateService.toggleWin(isChecked, timestamp);
  }
}
