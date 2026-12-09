import { Routes } from '@angular/router';
import { AuthGuard } from '@app/data-access';

export const RECIPE_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./features/recipe-list/recipe-list.component').then(
                (m) => m.RecipeListComponent,
            ),
    },
    {
        path: 'account',
        loadComponent: () =>
            import('./features/recipes-account/recipes-account.component').then(
                (m) => m.RecipesAccountComponent,
            ),
        canActivate: [AuthGuard],
    },
    {
        path: 'create',
        loadComponent: () =>
            import('./features/recipe-create/recipe-create.component').then(
                (m) => m.RecipeCreateComponent,
            ),
        canActivate: [AuthGuard],
    },
    {
        path: 'account',
        loadComponent: () =>
            import('./features/recipes-account/recipes-account.component').then(
                (m) => m.RecipesAccountComponent,
            ),
        // canActivate: [AuthGuard],
    },
    {
        path: ':id',
        loadComponent: () =>
            import('./features/recipe-detail/recipe-detail.component').then(
                (m) => m.RecipeDetailComponent,
            ),
    },
    {
        path: ':id/edit',
        loadComponent: () =>
            import('./features/recipe-create/recipe-create.component').then(
                (m) => m.RecipeCreateComponent,
            ),
        canActivate: [AuthGuard],
    },
];
