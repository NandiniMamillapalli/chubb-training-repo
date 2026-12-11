// // import { Component, inject } from '@angular/core';
// // import { Employee } from './employee';

// // @Component({
// //   selector: 'app-root',
// //   imports: [],
// //   templateUrl: './app.html',
// //   styleUrl: './app.css'
// // })
// // export class App {

// //   employeeService = inject(Employee); //new Employee(); // dependency injection

// //   employees = this.employeeService.getEmployees(); //Null Ref Exception

// // }

// import { Component } from '@angular/core';
// import { CalculatorComponent } from './calculator/calculator.component';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [CalculatorComponent],
//   template: `<app-calculator></app-calculator>`
// })
// export class AppComponent {}


import { Component } from '@angular/core';
import { CalculatorComponent } from './calculator/calculator';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CalculatorComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}


// // Employee employeeService -- Reference to the Employee class, but it is not initialized.
// // Employee employeeService = new Employee(); You have tightly coupled -- This line is commented out, so the employeeService is not being instantiated, leading to a null reference exception when trying to call getEmployees() on it.