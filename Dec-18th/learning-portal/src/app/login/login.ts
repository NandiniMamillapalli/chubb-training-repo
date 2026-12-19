// import { Component, inject, signal } from '@angular/core';
// import { Router } from '@angular/router';
// import { Auth } from '../auth';

// @Component({
//   selector: 'app-login',
//   imports: [],
//   templateUrl: './login.html',
//   styleUrl: './login.css'
// })
// export class Login {

//   auth = inject(Auth);
//   router = inject(Router);

//   errorMessage = signal('');

//   login(username: string, password: string) {

//     this.errorMessage.set('');

//     this.auth.login(username, password).subscribe({

//       next: response => {

//         console.log('Login successful');

//         this.router.navigate(['/payroll']);

//       },

//       error: err => {

//         this.errorMessage.set('Login failed');

//       }

//     });

//   }

// }


// import { Component, inject, signal } from '@angular/core';
// import { Router } from '@angular/router';
// import { HttpErrorResponse } from '@angular/common/http';
// import { Auth } from '../auth';

// @Component({
//   selector: 'app-login',
//   imports: [],
//   templateUrl: './login.html',
//   styleUrl: './login.css'
// })
// export class Login {

//   auth = inject(Auth);
//   router = inject(Router);

//   errorMessage = signal('');

//   login(username: string, password: string) {

//     this.errorMessage.set('');

//     this.auth.login(username, password).subscribe({

//       next: (response: unknown) => {

//         console.log('Login successful', response);

//         this.router.navigate(['/payroll']);

//       },

//       error: (err: HttpErrorResponse) => {

//         console.log(err);

//         this.errorMessage.set('Login failed');

//       }

//     });

//   }

// }


import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  private auth = inject(Auth);
  private router = inject(Router);

  username = '';
  password = '';
  message = '';

  loginUser(): void {

    const success = this.auth.login(this.username, this.password);

    if (success) {
      this.router.navigate(['/dashboard']);
    } else {
      this.message = 'Invalid username or password';
    }
  }
}