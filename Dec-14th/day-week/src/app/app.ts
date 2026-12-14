import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  day='';
getDay (id: number) {
	switch(id){
		case 1:
			this.day="Monday";
			break;
		case 2:
			this.day="Tueday";
			break;
		case 3:
			this.day="Wednesday";
			break;
		case 4:
			this.day="Thursday";
			break;
		case 5:
			this.day="Friday";
			break;
		case 6:
			this.day="Saturday";
			break;
		case 7:
			this.day="Sunday";
			break;
		default:
			this.day="Invalid day";
			
	}
}
}
