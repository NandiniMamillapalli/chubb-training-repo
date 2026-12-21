import { Component } from '@angular/core';
import { Temperature } from './temperature/temperature';

@Component({
  selector: 'app-root',
  imports: [Temperature],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}