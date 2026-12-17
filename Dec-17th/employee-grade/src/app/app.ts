import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GradePipe } from './grade-pipe';
@Component({
  imports: [RouterOutlet, GradePipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
}
