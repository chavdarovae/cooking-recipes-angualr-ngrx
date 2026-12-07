import { authActions } from '../../../data-access/store/auth-actions';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { selectIsSubmitting } from '@app/data-access';
import { InputFieldComponent } from '@app/ui';
import { Store } from '@ngrx/store';
import { combineLatest } from 'rxjs';

@Component({
    selector: 'rcp-register-component',
    templateUrl: './register-component.html',
    styleUrl: './register-component.scss',
    imports: [CommonModule, FormsModule, RouterModule, InputFieldComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterComponent {
    private store = inject(Store);

    // store state
    protected readonly store$ = combineLatest({
        isSubmitting: this.store.select(selectIsSubmitting),
    });

    // store state
    protected readonly credentials = {
        username: '',
        email: '',
        password: '',
        rePassword: '',
    };

    protected onSubmit() {
        const { rePassword, ...request } = this.credentials;
        this.store.dispatch(authActions.register({ request }));
    }
}
