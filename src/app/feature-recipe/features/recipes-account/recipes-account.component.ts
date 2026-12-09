import {
    ChangeDetectionStrategy,
    Component,
    computed,
    inject,
    signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { RecipeQuery } from '../../utils/recipe.models';
import { FormsModule } from '@angular/forms';
import { tap, combineLatest, map, distinctUntilChanged, filter } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { UserCreateEditModel } from '@app/feature-user/utils/user.models';
import { InputFieldComponent, InputSelectComponent } from '@app/ui';
import { Store } from '@ngrx/store';
import { UserRolesEnum } from '@app/utils';
import { authActions, selectCurrentUser } from '@app/data-access';
import { selectRecipeListRes } from '@app/feature-recipe/store/recipe-reducers';
import { recipeActions } from '@app/feature-recipe/store/recipe-actions';

type ViewModeType = 'edit' | 'read';

@Component({
    selector: 'rcp-recipes-account',
    templateUrl: './recipes-account.component.html',
    styleUrl: './recipes-account.component.scss',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        RouterLink,
        FormsModule,
        AsyncPipe,
        InputFieldComponent,
        InputSelectComponent,
    ],
})
export class RecipesAccountComponent {
    // services
    protected store = inject(Store);

    // state
    protected currUser!: UserCreateEditModel | null | undefined;
    protected currMode = signal<ViewModeType>('read');

    // store state
    protected storeData$ = combineLatest({
        currUser: this.store.select(selectCurrentUser),
        ownRecipesRes: this.store.select(selectRecipeListRes),
    }).pipe(
        tap((res) => {
            this.currUser = res.currUser
                ? new UserCreateEditModel(res.currUser)
                : null;
        }),
    );

    // computed
    protected isEditMode = computed(() => this.currMode() === 'edit');

    // auxiliary constant
    protected readonly userRolesEnum = UserRolesEnum;

    constructor() {}

    ngOnInit(): void {
        this.store
            .select(selectCurrentUser)
            .pipe(
                map((user) => user?.id),
                distinctUntilChanged(),
                filter((userId: string | undefined) => !!userId),
            )
            .subscribe((userId) => {
                this.store.dispatch(
                    recipeActions.getAllRecipes({
                        query: new RecipeQuery(undefined, userId),
                    }),
                );
            });
    }

    protected updateOwnAccount() {
        this.store.dispatch(
            authActions.updateOwnAccount({
                user: this.currUser!.toUpdateDTO(),
            }),
        );
    }

    protected setCurrViewMode(mode: ViewModeType) {
        this.currMode.set(mode);
    }
}
