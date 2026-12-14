import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  cities : string[] = [
	'Hyderabad',
    'Mumbai',
    'Delhi',
    'Pune',
    'Chennai'
];
showCities: Boolean = true;
deleteCity(index: number) {
	this.cities.splice(index, 1);
}
clearAll(){
	this.cities=[];
}
toggleCities() {
	this.showCities = !this.showCities;
}

}
