import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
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
export class Prediction implements OnInit {
  coinStateService = inject(CoinStateService);
  streakProbability$!: Observable<StreakProbability>;

  ngOnInit() {
    this.streakProbability$ = this.coinStateService.streakProbability$;
  }
}
