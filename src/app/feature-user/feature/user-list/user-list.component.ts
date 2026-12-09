import {
    ChangeDetectionStrategy,
    Component,
    computed,
    effect,
    inject,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgForm } from '@angular/forms';
import {
    InputFieldComponent,
    InputSelectComponent,
    ModalComponent,
} from '@app/ui';
import { IUserRes, UserRolesEnum } from '@app/utils';
import { combineLatest } from 'rxjs';
import { Store } from '@ngrx/store';
import { AsyncPipe } from '@angular/common';
import { UserQuery } from '@app/feature-user/utils/user.models';
import {
    selectIsLoading,
    selectUserListRes,
    selectValidatonErrors,
} from '../../store/user-reducers';
import { userActions } from '@app/feature-user/store/user-actions';
import { toSignal } from '@angular/core/rxjs-interop';
import { PaginationComponent } from '@app/ui/pagination/pagination.component';

@Component({
    selector: 'app-user-list',
    templateUrl: './user-list.component.html',
    styleUrl: './user-list.component.scss',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.Default,
    imports: [
        RouterLink,
        InputFieldComponent,
        InputSelectComponent,
        AsyncPipe,
        ModalComponent,
        PaginationComponent,
    ],
    providers: [NgForm],
})
export class UserListComponent {
    // services
    private store = inject(Store);
    private route = inject(ActivatedRoute);
    private router = inject(Router);

    // store state
    protected store$ = combineLatest({
        userListRes: this.store.select(selectUserListRes),
        isLoading: this.store.select(selectIsLoading),
        backendErrors: this.store.select(selectValidatonErrors),
    });

    // state
    protected currUser!: IUserRes;

    // input from url
    protected readonly queryParams = toSignal(this.route.queryParamMap);

    // computed
    protected readonly query = computed(() => {
        const qp = this.queryParams();
        return new UserQuery(
            qp?.get('search') ?? undefined,
            qp?.get('role') ?? undefined,
            qp?.get('page') ?? undefined,
            qp?.get('pageSize') ?? undefined,
            qp?.get('sort') ?? undefined,
        );
    });

    // auxiliary variables
    protected showModal!: boolean;

    // auxiliary constants
    protected readonly userRolesEnum = UserRolesEnum;

    constructor() {
        effect(() => {
            const query = this.query();
            this.store.dispatch(userActions.getAllUsers({ query }));
        });
    }

    protected onSearchStrChang(searchStr: string) {
        this.router.navigate([], {
            queryParams: searchStr
                ? { search: searchStr, page: 1 }
                : { search: searchStr, page: 0 },
            queryParamsHandling: 'merge', // keeps existing params
        });
    }

    protected onRoleChange(role: string) {
        this.router.navigate([], {
            queryParams: role
                ? { role: role, page: 1 }
                : { role: role, page: 0 },
            queryParamsHandling: 'merge', // keeps existing params
        });
    }

    protected showDeleteUserDialog(user: IUserRes) {
        this.currUser = user;
        this.showModal = true;
    }

    protected onModalClosed(confirmation: boolean) {
        this.showModal = false;
        if (confirmation && this.currUser) {
            this.store.dispatch(
                userActions.deleteUser({ userId: this.currUser.id }),
            );
        }
    }

    protected onPagingChange(paging: { page: number; pageSize: number }) {
        this.router.navigate([], {
            queryParams: paging,
            queryParamsHandling: 'merge', // keeps existing params
        });
    }
}
