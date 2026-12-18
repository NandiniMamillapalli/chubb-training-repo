
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private loggedIn = signal(false);
  private username = signal('');

  login(username: string, password: string): boolean {
    if (username === 'admin' && password === '12345') {
      this.loggedIn.set(true);
      this.username.set(username);
      return true;
    }

    return false;
  }

  logout(): void {
    this.loggedIn.set(false);
    this.username.set('');
  }

  isLoggedIn(): boolean {
    return this.loggedIn();
  }

  getUsername(): string {
    return this.username();
  }
}
