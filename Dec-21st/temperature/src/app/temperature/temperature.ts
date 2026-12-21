
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-temperature',
  imports: [],
  templateUrl: './temperature.html',
  styleUrl: './temperature.css'
})
export class Temperature {

  temperature = signal(24);

  increase() {
    if (this.temperature() < 30) {
      this.temperature.update(value => value + 1);
    }
  }

  decrease() {
    if (this.temperature() > 16) {
      this.temperature.update(value => value - 1);
    }
  }

  reset() {
    this.temperature.set(24);
  }
}
