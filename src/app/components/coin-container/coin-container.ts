import { Component, inject, OnInit } from '@angular/core';
import { Coin } from '../coin/coin';
import {
  CoinStateService,
  FlipHistory,
  StreakProbability,
} from '../../services/coin/coin-state.service';
import { map, Observable, take } from 'rxjs';
import { CommonModule } from '@angular/common';
import { Prediction } from '../prediction/prediction';

@Component({
  selector: 'app-coin-container',
  imports: [Coin, CommonModule, Prediction],
  templateUrl: './coin-container.html',
  styleUrl: './coin-container.scss',
})
export class CoinContainer implements OnInit {
  coinStateService = inject(CoinStateService);
  coinFlipHistory$!: Observable<FlipHistory[]>;
  last10Items$!: Observable<FlipHistory[]>;
  streakProbability$!: Observable<StreakProbability>;
  isFlipping: boolean = false;

  ngOnInit(): void {
    this.coinFlipHistory$ = this.coinStateService.flipHistory$.pipe(
      map((flipArray) => [...flipArray].reverse())
    );

    this.last10Items$ = this.coinFlipHistory$.pipe(take(10));

    this.streakProbability$ = this.coinStateService.streakProbability$;
  }

  flipCoin() {
    this.isFlipping = true;
    this.coinStateService.flipCoin();

    setTimeout(() => {
      this.isFlipping = false;
    }, 1500);
  }

  onWinCheckboxChange(event: Event, timestamp: number) {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.coinStateService.toggleWin(isChecked, timestamp);
  }

  onCompletedCheckBoxChange(event: Event, timestamp: number) {
    const isCompleted = (event.target as HTMLInputElement).checked;
    this.coinStateService.toggleCompleted(isCompleted, timestamp);
  }
}
