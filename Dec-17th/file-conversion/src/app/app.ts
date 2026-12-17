import { Component } from '@angular/core';
import { FileSizePipe } from './file-size-pipe';

@Component({
  selector: 'app-root',
  imports: [FileSizePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}