
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-update-marks',
  imports: [],
  templateUrl: './update-marks.html',
  styleUrl: './update-marks.css'
})
export class UpdateMarks {

  @Input() marks: number[] = [75, 80, 85];

  @Output() marksChange = new EventEmitter<number[]>();

  subjects = ['Mathematics', 'Science', 'English'];

  increaseMark(index: number) {

    if (this.marks[index] < 100) {

      const updatedMarks = [...this.marks];

      updatedMarks[index]++;

      this.marksChange.emit(updatedMarks);
    }
  }

  decreaseMark(index: number) {

    if (this.marks[index] > 0) {

      const updatedMarks = [...this.marks];

      updatedMarks[index]--;

      this.marksChange.emit(updatedMarks);
    }
  }

  resetMarks() {

    this.marksChange.emit([75, 80, 85]);

  }

}
