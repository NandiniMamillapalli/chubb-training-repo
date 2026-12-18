
import { Routes } from '@angular/router';

import { Home } from './home/home';
import { Courses } from './courses/courses';
import { Dashboard } from './dashboard/dashboard';
import { Login } from './login/login';
import { CourseDetails } from './course-details/course-details';

import { authGuard } from './auth-guard';

export const routes: Routes = [
  { path: '', component: Home },

  { path: 'courses', component: Courses },

  { path: 'course-details/:id', component: CourseDetails },

  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard]
  },

  { path: 'login', component: Login },

  { path: '**', redirectTo: '' }
];
