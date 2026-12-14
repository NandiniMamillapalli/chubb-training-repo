import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  students = [
    {name: 'Rahul', marks: 85},
    {name: 'Priya', marks: 72},
    {name: 'David', marks:45},
    {name: 'Sneha', marks: 30},
    {name: 'Arjun', marks: 95}
  ];
}
