import { Injectable } from '@angular/core';
import {
  BehaviorSubject,
  combineLatest,
  forkJoin,
  map,
  Observable,
  take,
} from 'rxjs';

type HeadsOrTails = 'HEADS' | 'TAILS';

export interface CoinFlipState {
  isHeads: boolean;
  text: HeadsOrTails;
}

export interface FlipHistory {
  result: HeadsOrTails;
  timestamp: number;
  isWin: boolean;
  isCompleted: boolean;
}

export interface StreakProbability {
  prediction: 'WIN' | 'LOSS';
  probability: number;
  streakLength: number;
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
      isCompleted: false,
    };

    this._coinStateSubject.next(newState);
    const currentHistory = this._flipHistorySubject.getValue();
    this._flipHistorySubject.next([...currentHistory, newFlip]);
  }

  toggleWin(isWin: boolean, timestamp: number) {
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

  toggleCompleted(isCompleted: boolean, timestamp: number) {
    const currentHistory = this._flipHistorySubject.getValue();

    const updatedHistory = currentHistory.map((flip) => {
      if (flip.timestamp === timestamp) {
        return {
          ...flip,
          isCompleted: isCompleted,
        };
      }
      return flip;
    });

    this._flipHistorySubject.next(updatedHistory);
  }

  readonly streakProbability$: Observable<StreakProbability> =
    this.flipHistory$.pipe(
      map((history) => {
        let streakLength = 0;
        let lastResultIsWin: boolean | null = null;

        for (let i = history.length - 1; i >= 0; i--) {
          const currentFlip = history[i];

          if (lastResultIsWin === null) {
            lastResultIsWin = currentFlip.isWin;
            streakLength = 1;
          } else if (currentFlip.isWin === lastResultIsWin) {
            streakLength++;
          } else {
            break;
          }
        }

        const probability = streakLength === 0 ? 0.5 : 1 - 0.5 ** streakLength;
        const prediction = lastResultIsWin === false ? 'WIN' : 'LOSS';

        return { probability, prediction, streakLength };
      })
    );

  readonly combinedStreakData$: Observable<unknown> = this.flipHistory$.pipe(
    map((history) => {
      //for every new history emission build the probability into it.
      const newHistory = [...history];
    })
  );
}
