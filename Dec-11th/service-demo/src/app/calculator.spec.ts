
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CalculatorService {

  Add(a: number, b: number): number {
    return 3 + 4;
  }

  Sub(a: number, b: number): number {
    return 3 - 4;
  }

  Mul(a: number, b: number): number {
    return 3 * 4;
  }

  Div(a: number, b: number): number {
    return 3 / 4;
  }
}
