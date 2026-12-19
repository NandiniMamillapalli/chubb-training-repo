import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, switchMap, tap, throwError } from 'rxjs';

interface LoginResponse {
  accessToken: string;
  refreshToken?: string;
}

interface UserProfile {
  username: string;
  firstName: string;
  lastName?: string;
  role?: string;
}

@Injectable({ providedIn: 'root' })
export class Auth {
  private http = inject(HttpClient);

  token = signal(localStorage.getItem('accessToken') ?? '');
  role = signal(localStorage.getItem('role') ?? '');
  username = signal(localStorage.getItem('username') ?? '');
  isLoggedIn = computed(() => this.token().length > 0);

  login(username: string, password: string) {
    return this.http.post<LoginResponse>(
      'https://dummyjson.com/auth/login',
      { username, password }
    ).pipe(
      tap(response => {
        localStorage.setItem('accessToken', response.accessToken);
        this.token.set(response.accessToken);
      }),
      switchMap(() => this.http.get<UserProfile>('https://dummyjson.com/auth/me')),
      tap(user => {
        const userRole = (user.role ?? 'user').toLowerCase();
        this.username.set(user.username);
        this.role.set(userRole);
        localStorage.setItem('username', user.username);
        localStorage.setItem('role', userRole);
      }),
      map(user => user),
      catchError(error => {
        this.logout();
        return throwError(() => error);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    this.token.set('');
    this.role.set('');
    this.username.set('');
  }
}
