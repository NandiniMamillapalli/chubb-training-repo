import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  products = [
	{id: 101, name: 'Laptop', stock:10},
	{id: 102, name: 'Mouse', stock:0},
	{id: 103, name: 'Keyboard', stock:3},
	{id: 104, name: 'Monitor', stock:15},

];
}
