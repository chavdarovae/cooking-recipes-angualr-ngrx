import { AsyncPipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    effect,
    inject,
    input,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { combineLatest, tap } from 'rxjs';
import { ModalComponent } from '@app/ui';
import { selectCurrentUser } from '@app/data-access';
import { IRecipeRes } from '@app/feature-recipe/utils/recipe.interface';
import { Store } from '@ngrx/store';
import { recipeActions } from '@app/feature-recipe/store/recipe-actions';
import {
    selectIsLoading,
    selectRecipe,
    selectValidatonErrors,
} from '../../store/recipe-reducers';

type RecipeUserInteractionType = 'deleteDialog' | 'delete' | 'recommend';

@Component({
    selector: 'app-recipe-detail',
    standalone: true,
    templateUrl: './recipe-detail.component.html',
    styleUrl: './recipe-detail.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [RouterLink, ModalComponent, AsyncPipe],
})
export class RecipeDetailComponent {
    private store = inject(Store);

    // implicit input from routing
    readonly id = input<string>();

    // main entity
    protected currRecipe!: IRecipeRes | null;
    protected store$ = combineLatest({
        isLoading: this.store.select(selectIsLoading),
        recipe: this.store.select(selectRecipe),
        backendErrors: this.store.select(selectValidatonErrors),
        currUser: this.store.select(selectCurrentUser),
    }).pipe(
        tap((data) => {
            this.currRecipe = data.recipe;
            this.isRecommendedByCurrUser = !!data.recipe?.recommendList?.some(
                (id) => id === data.currUser?._id,
            );
        }),
    );

    // auxiliary variables
    protected showModal = false;
    protected isRecommendedByCurrUser!: boolean;

    constructor() {
        effect(() => {
            const recipeId = this.id();
            if (!recipeId) {
                return;
            }
            this.store.dispatch(recipeActions.getRecipeById({ recipeId }));
        });
    }

    protected onModalClosed(confirmation: boolean) {
        if (confirmation) {
            this.modifyEntity('delete');
        }
        this.showModal = false;
    }

    protected modifyEntity(action: RecipeUserInteractionType) {
        if (!this.currRecipe?.id) return;
        switch (action) {
            case 'deleteDialog':
                this.showModal = true;
                break;
            case 'delete':
                this.store.dispatch(
                    recipeActions.deleteRecipeById({
                        recipeId: this.currRecipe.id,
                    }),
                );
                break;
            case 'recommend':
                this.store.dispatch(
                    recipeActions.recommendRecipeById({
                        recipeId: this.currRecipe.id,
                    }),
                );
                break;
        }
    }
}
