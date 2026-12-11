
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UpdateMarks } from './update-marks/update-marks';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UpdateMarks],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  name = 'Arjun Kumar';

  marks: number[] = [75, 80, 85];

  get totalMarks() {
    return this.marks.reduce((total, mark) => total + mark, 0);
  }

  get percentage() {
    return (this.totalMarks / 300) * 100;
  }

  get result() {
    return this.percentage >= 40 ? 'Pass' : 'Fail';
  }

  updateMarks(newMarks: number[]) {
    this.marks = newMarks;
  }
}
