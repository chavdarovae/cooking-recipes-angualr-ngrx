import { Routes } from '@angular/router';

import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { AboutComponent } from '@feature-about';
import { userFeatureKey, userReducer, userEffects } from '@feature-user';
import {
    recipeEffects,
    recipeFeatureKey,
    recipeReducer,
} from '@feature-recipe';

export const APP_ROUTES: Routes = [
    {
        path: '',
        redirectTo: '/about',
        pathMatch: 'full',
    },
    {
        path: 'about',
        component: AboutComponent,
    },
    {
        path: '',
        loadChildren: () => import('@feature-auth').then((m) => m.AUTH_ROUTES),
    },
    {
        path: 'users',
        loadChildren: () => import('@feature-user').then((m) => m.USER_ROUTES),
        providers: [
            provideState(userFeatureKey, userReducer),
            provideEffects(userEffects),
        ],
    },
    {
        path: 'recipes',
        loadChildren: () =>
            import('@feature-recipe').then((m) => m.RECIPE_ROUTES),
        providers: [
            provideState(recipeFeatureKey, recipeReducer),
            provideEffects(recipeEffects),
        ],
    },
    {
        path: '404',
        loadComponent: () =>
            import('@data-access').then((c) => c.PageNotFoundComponent),
    },
    {
        path: '**',
        redirectTo: '/404',
        pathMatch: 'full',
    },
];
