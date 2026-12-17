import { Component } from '@angular/core';
import { DiscountPipe } from './discount-pipe';

@Component({
  selector: 'app-root',
  imports: [DiscountPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}