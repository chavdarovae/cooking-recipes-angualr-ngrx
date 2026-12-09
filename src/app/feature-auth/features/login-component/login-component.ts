import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { authActions, selectIsSubmitting } from '@app/data-access';
import { InputFieldComponent } from '@app/ui';
import { ILoginUser } from '@app/utils';
import { Store } from '@ngrx/store';
import { combineLatest } from 'rxjs';

@Component({
    selector: 'rcp-login',
    templateUrl: './login-component.html',
    styleUrl: './login-component.scss',
    imports: [CommonModule, FormsModule, RouterModule, InputFieldComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
    private store = inject(Store);

    protected readonly store$ = combineLatest({
        isSubmitting: this.store.select(selectIsSubmitting),
    });

    protected readonly credentials: ILoginUser = {
        email: '',
        password: '',
    };

    protected onLogin() {
        this.store.dispatch(authActions.login({ request: this.credentials }));
    }
}
