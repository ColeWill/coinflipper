import { Component, Signal, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CoinContainer } from './components/coin/coin-container/coin-container';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CoinContainer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('coinflipper');
}
