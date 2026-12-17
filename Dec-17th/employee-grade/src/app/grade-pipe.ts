
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'grade',
  standalone: true
})
export class GradePipe implements PipeTransform {

  transform(marks: unknown): string {

    if (
      typeof marks !== 'number' ||
      !Number.isFinite(marks) ||
      marks < 0 ||
      marks > 100
    ) {
      return 'Invalid Score';
    }

    if (marks >= 90) {
      return 'Excellent';
    } 
    else if (marks >= 75) {
      return 'Very Good';
    } 
    else if (marks >= 60) {
      return 'Good';
    } 
    else if (marks >= 40) {
      return 'Average';
    } 
    else {
      return 'Poor';
    }
  }
}
