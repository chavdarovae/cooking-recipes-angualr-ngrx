import { AsyncPipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    effect,
    inject,
} from '@angular/core';
import { NgForm } from '@angular/forms';
import { recipeActions } from '@app/feature-recipe/store/recipe-actions';
import {
    selectIsLoading,
    selectRecipeListRes,
    selectValidatonErrors,
} from '@app/feature-recipe/store/recipe-reducers';
import { CardComponent } from '@app/feature-recipe/ui/card-component.ts/card.component';
import { RecipeQuery } from '@app/feature-recipe/utils/recipe.models';
import { InputFieldComponent } from '@app/ui';
import { Store } from '@ngrx/store';
import { combineLatest } from 'rxjs';
import { PaginationComponent } from '@app/ui/pagination/pagination.component';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { selectCurrentUser } from '@app/data-access';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
    selector: 'app-recipe-list',
    templateUrl: './recipe-list.component.html',
    styleUrl: './recipe-list.component.scss',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        AsyncPipe,
        CardComponent,
        InputFieldComponent,
        PaginationComponent,
        RouterLink,
    ],
    providers: [NgForm],
})
export class RecipeListComponent {
    // services
    private store = inject(Store);
    private router = inject(Router);
    private route = inject(ActivatedRoute);

    // store state
    protected data$ = combineLatest({
        isLoading: this.store.select(selectIsLoading),
        recipeListRes: this.store.select(selectRecipeListRes),
        backendErrors: this.store.select(selectValidatonErrors),
        currUser: this.store.select(selectCurrentUser),
    });

    // input from url
    protected readonly queryParams = toSignal(this.route.queryParamMap);

    // computed
    protected readonly query = computed(() => {
        const qp = this.queryParams();
        return new RecipeQuery(
            qp?.get('search') ?? undefined,
            qp?.get('owner') ?? undefined,
            qp?.get('page') ?? undefined,
            qp?.get('pageSize') ?? undefined,
            qp?.get('sort') ?? undefined,
        );
    });

    constructor() {
        effect(() => {
            const query = this.query();
            this.store.dispatch(recipeActions.getAllRecipes({ query }));
        });
    }

    protected onSearchStringChange(searchStr: string) {
        this.router.navigate([], {
            queryParams: { search: searchStr, page: 1 },
            queryParamsHandling: 'merge', // keeps existing params
        });
    }

    protected onPagingChange(paging: { page: number; pageSize: number }) {
        this.router.navigate([], {
            queryParams: paging,
            queryParamsHandling: 'merge', // keeps existing params
        });
    }
}
