import { inject, Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AlertService } from '../services/alert.service';
import { Store } from '@ngrx/store';
import { selectCurrentUser } from '../store/auth-reducers';
import { map, take } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class AuthGuard implements CanActivate {
    private readonly store = inject(Store);
    private readonly alertService = inject(AlertService);
    private readonly router = inject(Router);

    canActivate() {
        return this.store.select(selectCurrentUser).pipe(
            take(1),
            map((currUser) => {
                if (currUser) {
                    return true;
                }

                this.router.navigateByUrl('login');
                this.alertService.showAlert({
                    alert: 'You are not authorised for this section. Please login!',
                    type: 'warning',
                });
                return false;
            }),
        );
    }
}
