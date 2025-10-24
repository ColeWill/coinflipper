import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { map, Observable, Subscription } from 'rxjs';
import {
  CoinStateService,
  StreakProbability,
} from '../../services/coin/coin-state.service';

@Component({
  selector: 'app-prediction',
  imports: [CommonModule],
  templateUrl: './prediction.html',
  styleUrl: './prediction.scss',
})
export class Prediction {
  coinStateService = inject(CoinStateService);
  readonly streakProbability$ = this.coinStateService.streakProbability$;

  private readonly JIT_SAFELIST = [
    'bg-green-50',
    'bg-green-100',
    'bg-green-200',
    'bg-green-300',
    'bg-green-400',
    'bg-green-500',
    'bg-red-50',
    'bg-red-100',
    'bg-red-200',
    'bg-red-300',
    'bg-red-400',
    'bg-red-500',
  ];

  readonly colorClassName$: Observable<string> = this.streakProbability$.pipe(
    map((updatedValue) => {
      const { prediction, probability } = updatedValue;

      let greenRed = prediction === 'WIN' ? 'green' : 'red';
      let colorValue: number | null;

      if (probability === 0.75) {
        colorValue = 100;
      } else if (probability === 0.875) {
        colorValue = 200;
      } else if (probability === 0.9375) {
        colorValue = 300;
      } else if (probability === 0.96875) {
        colorValue = 400;
      } else if (probability >= 0.984375) {
        colorValue = 500;
      } else {
        colorValue = null;
      }

      let className: string =
        colorValue === null ? '' : `bg-${greenRed}-${colorValue}`;

      return className;
    })
  );
}
