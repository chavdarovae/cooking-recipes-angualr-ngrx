import { createActionGroup, emptyProps, props } from '@ngrx/store';
import {
    ICreateRecipe,
    IRecipeRes,
    IRecipeQuery,
    IUpdateRecipe,
} from '../utils/recipe.interface';
import { IBackendErrors, IGenericListRes } from '@app/utils';

export const recipeActions = createActionGroup({
    source: 'recipeActions',
    events: {
        getAllRecipes: props<{ query: IRecipeQuery }>(),
        getAllRecipesSuccess: props<{
            recipeListRes: IGenericListRes<IRecipeRes>;
        }>(),
        getAllRecipesFailure: props<{ errors: IBackendErrors }>(),

        getRecipeById: props<{ recipeId: string }>(),
        getRecipeByIdSuccess: props<{ recipe: IRecipeRes }>(),
        getRecipeByIdFailure: props<{ errors: IBackendErrors }>(),

        createRecipe: props<{ recipe: ICreateRecipe }>(),
        createRecipeSuccess: props<{ recipe: IRecipeRes }>(),
        createRecipeFailure: props<{ errors: IBackendErrors }>(),

        deleteRecipeById: props<{ recipeId: string }>(),
        deleteRecipeByIdSuccess: emptyProps(),
        deleteRecipeByIdFailure: props<{ errors: IBackendErrors }>(),

        updateRecipeById: props<{ recipe: IUpdateRecipe }>(),
        updateRecipeByIdSuccess: props<{ recipe: IRecipeRes }>(),
        updateRecipeByIdFailure: props<{ errors: IBackendErrors }>(),

        recommendRecipeById: props<{ recipeId: string }>(),
        recommendRecipeByIdSuccess: props<{ recipe: IRecipeRes }>(),
        recommendRecipeByIdFailure: props<{ errors: IBackendErrors }>(),
    },
});
