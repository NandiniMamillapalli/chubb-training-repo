
import { Routes } from '@angular/router';

import { Store } from './store/store';

export const routes: Routes = [

    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },

    {
        path: ':page',
        component: Store
    },

    {
        path: '**',
        redirectTo: 'home'
    }

];
