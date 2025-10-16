import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';

type HeadsOrTails = 'HEADS' | 'TAILS';

export interface CoinFlipState {
  isHeads: boolean;
  text: HeadsOrTails;
}

export interface FlipHistory {
  result: HeadsOrTails;
  timestamp: number;
  isWin: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class CoinStateService {
  private readonly _coinStateSubject = new BehaviorSubject<CoinFlipState>({
    isHeads: true,
    text: 'HEADS',
  });
  private readonly _flipHistorySubject = new BehaviorSubject<FlipHistory[]>([]);

  readonly coinState$ = this._coinStateSubject.asObservable();
  readonly flipHistory$ = this._flipHistorySubject.asObservable();
  readonly coinText$: Observable<HeadsOrTails> = this.coinState$.pipe(
    map((state) => state.text)
  );

  constructor() {
    this.flipCoin();
  }

  flipCoin() {
    const randFlip = Math.floor(Math.random() * 10) % 2 === 0;
    const headsOrTailsText = randFlip ? 'HEADS' : 'TAILS';

    const newState: CoinFlipState = {
      isHeads: randFlip,
      text: headsOrTailsText,
    };

    const newFlip: FlipHistory = {
      result: headsOrTailsText,
      timestamp: Date.now(),
      isWin: false,
    };

    this._coinStateSubject.next(newState);
    const currentHistory = this._flipHistorySubject.getValue();
    this._flipHistorySubject.next([...currentHistory, newFlip]);
  }

  toggleWin(isWin: boolean, timestamp: number) {
    console.log('toggleWin:', isWin, timestamp);
    const currentHistory = this._flipHistorySubject.getValue();

    const updatedHistory = currentHistory.map((flip) => {
      if (flip.timestamp === timestamp) {
        return {
          ...flip,
          isWin: isWin,
        };
      }
      return flip;
    });

    this._flipHistorySubject.next(updatedHistory);
  }
}
