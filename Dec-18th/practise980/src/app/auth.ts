
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private loggedIn = signal(false);

  login(username: string, password: string): boolean {

    if (username === 'admin' && password === '12345') {
      this.loggedIn.set(true);
      return true;
    }

    return false;
  }

  isLoggedIn(): boolean {
    return this.loggedIn();
  }

  logout(): void {
    this.loggedIn.set(false);
  }

}
