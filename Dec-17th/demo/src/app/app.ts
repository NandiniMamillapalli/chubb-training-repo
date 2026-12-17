import { Component } from '@angular/core';
import {
  UpperCasePipe,
  LowerCasePipe,
  TitleCasePipe,
  CurrencyPipe,
  DatePipe,
  PercentPipe,
  DecimalPipe,
  SlicePipe,
  JsonPipe
} from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [
    UpperCasePipe,
    LowerCasePipe,
    TitleCasePipe,
    CurrencyPipe,
    DatePipe,
    PercentPipe,
    DecimalPipe,
    SlicePipe,
    JsonPipe
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  name = "nandini mamillapalli";

  salary = 75000;

  joiningDate = new Date(2026, 0, 15);

  performance = 0.85;

  rating = 4.5678;

  employee = {
    id: 101,
    name: "Nandini",
    age: 22,
    department: "Engineering",
    salary: 75000
  };

}