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
		{id: 101, name: 'Laptop', price: 55000},
		{id: 102, name: 'Smartphone', price: 25000},
		{id: 103, name: 'Monitor', price: 12000},
		{id: 104, name: 'Keyboard', price: 1500},
		{id: 105, name: 'Mouse', price: 800},
	];
	viewDetails(product: any) {
		alert(`Product: ${product.name}\nPrice: ${product.price}` );
	}
}
