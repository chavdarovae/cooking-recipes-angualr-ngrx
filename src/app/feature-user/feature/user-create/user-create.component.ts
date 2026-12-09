import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    effect,
    inject,
    input,
    signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { InputFieldComponent, InputSelectComponent } from '@app/ui';
import { IUserRes, UserRolesEnum } from '@app/utils';
import { combineLatest, tap } from 'rxjs';
import { Store } from '@ngrx/store';
import { selectUser } from '@app/feature-user/store/user-reducers';
import { userActions } from '@app/feature-user/store/user-actions';
import { UserCreateEditModel } from '@app/feature-user/utils/user.models';

type UserUserInteractionType = 'update' | 'create';

@Component({
    selector: 'app-user-create',
    templateUrl: './user-create.component.html',
    styleUrl: './user-create.component.scss',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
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
    protected currUser!: UserCreateEditModel;
    protected currMode = signal<UserUserInteractionType>('create');
    protected readonly userRolesEnum = UserRolesEnum;

    protected store$ = combineLatest({
        user: this.store.select(selectUser),
    }).pipe(
        tap((data: { user: IUserRes | null }) => {
            this.currUser = new UserCreateEditModel(data.user);
            this.currMode.set(this.currUser?.id ? 'update' : 'create');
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
        switch (action) {
            case 'create':
                this.store.dispatch(
                    userActions.createUser({
                        user: this.currUser.toCreateDTO(),
                    }),
                );
                break;
            case 'update':
                this.store.dispatch(
                    userActions.updateUserById({
                        user: this.currUser.toUpdateDTO(),
                    }),
                );
                break;
        }
    }
}
