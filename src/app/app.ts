import { Component, Signal, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CoinContainer } from './components/coin-container/coin-container';
import { Navbar } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CoinContainer, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('coinflipper');
}
