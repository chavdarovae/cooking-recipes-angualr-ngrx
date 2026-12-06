import { CommonModule } from '@angular/common';
import { Component, effect, inject, input, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { InputFieldComponent, InputSelectComponent } from '@app/ui';
import { IUser, UserRolesEnum } from '@app/utils';
import {
    UserCreateItem,
    UserEditItem,
} from '@app/feature-user/utils/user.models';
import { combineLatest, tap } from 'rxjs';
import { Store } from '@ngrx/store';
import { selectUser } from '@app/feature-user/store/user-reducers';
import { userActions } from '@app/feature-user/store/user-actions';

type UserUserInteractionType = 'update' | 'create';

@Component({
    selector: 'app-user-create',
    standalone: true,
    templateUrl: './user-create.component.html',
    styleUrl: './user-create.component.scss',
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        InputFieldComponent,
        InputSelectComponent,
    ],
})
export class UserCreateComponent {
    private store = inject(Store);

    // implicit input from routing
    readonly id = input<string>();

    // main entity
    currUser!: UserCreateItem | UserEditItem;
    protected currMode!: UserUserInteractionType;
    protected readonly userRolesEnum = UserRolesEnum;

    store$ = combineLatest({
        user: this.store.select(selectUser),
    }).pipe(
        tap((data: { user: IUser | null }) => {
            this.currUser = data?.user
                ? new UserEditItem(data.user)
                : new UserCreateItem();
            this.currMode = (this.currUser as UserEditItem)?._id
                ? 'update'
                : 'create';
        }),
    );

    constructor() {
        effect(() => {
            const userId = this.id();
            if (!userId) {
                return;
            }
            this.store.dispatch(userActions.getUserById({ userId }));
        });
    }

    protected onSubmit(action: UserUserInteractionType) {
        const user = { ...this.currUser };
        switch (action) {
            case 'create':
                this.store.dispatch(
                    userActions.createUser({ user: user as UserCreateItem }),
                );
                break;
            case 'update':
                this.store.dispatch(
                    userActions.updateUserById({ user: user as UserEditItem }),
                );
                break;
        }
    }
}
