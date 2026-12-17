
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fileSize',
  standalone: true
})
export class FileSizePipe implements PipeTransform {

  transform(bytes: number): string {

    if (!Number.isFinite(bytes) || bytes < 0) {
      return 'Invalid Size';
    }

    if (bytes < 1024) {
      return bytes + ' B';
    }

    const units = ['KB', 'MB', 'GB', 'TB'];

    let size = bytes / 1024;
    let unitIndex = 0;

    while (size >= 1024 && unitIndex < units.length - 1) {
      size = size / 1024;
      unitIndex++;
    }

    return size.toFixed(2) + ' ' + units[unitIndex];
  }
}
