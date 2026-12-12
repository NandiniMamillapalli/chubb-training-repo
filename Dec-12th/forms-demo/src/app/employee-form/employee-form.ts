import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  imports: [],
  selector: 'app-employee-form',
  styleUrl: './employee-form.css',
  templateUrl: './employee-form.html',
})
export class EmployeeForm {
  employee = {
    name: '',
    email: '',
    department: '',
    salary: null as number | null
  };
  submitted =false;
  registerEmployee() {
    this.submitted = true;
    console.log(this.employee);
  }
}
