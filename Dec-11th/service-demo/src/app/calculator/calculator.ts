
import { Component } from '@angular/core';
import { CalculatorService } from '../calculator';

@Component({
  selector: 'app-calculator',
  standalone: true,
  templateUrl: './calculator.html'
})
export class CalculatorComponent {

  result: number = 0;

  constructor(private calc: CalculatorService) {}

  add() {
    this.result = this.calc.Add(3, 4);
  }

  sub() {
    this.result = this.calc.Sub(3, 4);
  }

  mul() {
    this.result = this.calc.Mul(3, 4);
  }

  div() {
    this.result = this.calc.Div(3, 4);
  }
}
