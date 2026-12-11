import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})

// two way data binding --ng model
export class Employee {
  employeeId =101;
  employeeName = 'Rahul Sharma';
  designation = 'Software Architect';
  experience = 18;
  salary = 85000;
  department = 'IT';

  updateEmployeeDetails() {
    console.log('Employee details updated');
  }
}



// export class Employee {
//   //11-12
//   salary = 85000;
//   increaseSalary() {
//     this.salary += 5000;
//   }
//   decreaseSalary() {
//     this.salary -= 5000;
//   }
//   resetSalary() {
//     this.salary = 85000;
//   }

  // 10-12
  // employeeId =101;
  // employeeName = 'Rahul Sharma';
  // designation = 'Software Architect';
  // experience = 18;
  // salary = 85000;
  // department = 'IT';
  // isDisabled = true;
  // website = 'https://angular.dev';
// }
