import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { InputFieldComponent, InputTextareaComponent } from '@app/ui';
import { RecipeCreateEditModel } from '@app/feature-recipe/utils/recipe.models';
import { Store } from '@ngrx/store';
import { combineLatest, tap } from 'rxjs';
import {
    selectRecipe,
    selectIsLoading,
} from '@app/feature-recipe/store/recipe-reducers';
import { recipeActions } from '@app/feature-recipe/store/recipe-actions';
import { IRecipeRes } from '@app/feature-recipe/utils/recipe.interface';

type RecipeUserInteractionType = 'create' | 'update';

@Component({
    selector: 'app-recipe-create',
    standalone: true,
    templateUrl: './recipe-create.component.html',
    styleUrl: './recipe-create.component.scss',
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        InputFieldComponent,
        InputTextareaComponent,
    ],
})
export class RecipeCreateComponent {
    private store = inject(Store);

    // main entity
    protected currRecipe!: RecipeCreateEditModel;
    protected allowedAction!: RecipeUserInteractionType;
    protected data$ = combineLatest({
        isLoading: this.store.select(selectIsLoading),
        recipe: this.store.select(selectRecipe),
    }).pipe(
        tap((data) => {
            this.currRecipe = new RecipeCreateEditModel(data.recipe);
            this.allowedAction = (this.currRecipe as IRecipeRes)?.id
                ? 'update'
                : 'create';
        }),
    );

    protected onSubmit(action: RecipeUserInteractionType) {
        switch (action) {
            case 'update':
                this.store.dispatch(
                    recipeActions.updateRecipeById({
                        recipe: this.currRecipe.toUpdateDTO(),
                    }),
                );
                break;
            case 'create':
                this.store.dispatch(
                    recipeActions.createRecipe({
                        recipe: this.currRecipe.toCreateDTO(),
                    }),
                );
                break;
        }
    }
}
