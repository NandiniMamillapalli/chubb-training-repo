import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-payroll',
  imports: [],
  templateUrl: './payroll.html',
  styleUrl: './payroll.css'
})
export class Payroll {

  private http = inject(HttpClient);

  user = signal<any>(null);
  errorMessage = signal('');

  getProfile(): void {

    this.errorMessage.set('');

    this.http.get<any>('https://dummyjson.com/auth/me').subscribe({

      next: response => {
        this.user.set(response);
        console.log(response);
      },

      error: err => {
        console.log(err);
        this.errorMessage.set('Unable to fetch profile');
      }

    });

  }

}