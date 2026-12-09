import { AuthService } from '@app/data-access/services/auth.service';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { inject } from '@angular/core';
import { IUserRes, PersistantService } from '@app/utils';
import { authActions } from './auth-actions';
import { catchError, concatMap, map, of, switchMap, tap } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';

export const registerEffect = createEffect(
    (
        actions$ = inject(Actions),
        authService = inject(AuthService),
        persistantService = inject(PersistantService),
    ) => {
        return actions$.pipe(
            ofType(authActions.register),
            switchMap(({ request }) => {
                return authService.register(request).pipe(
                    map((currUser: IUserRes) => {
                        // side effects
                        persistantService.setToLocalStorage(
                            authService.CURR_USER_STPRAGE_KEY,
                            currUser,
                        );

                        return authActions.registerSuccess({
                            request: currUser,
                        });
                    }),
                    catchError((err: HttpErrorResponse) => {
                        return of(
                            authActions.registerFailure({
                                errors: err?.error?.errors,
                            }),
                        );
                    }),
                );
            }),
        );
    },
    { functional: true },
);

export const redirectEffectAfterRegisterSuccess = createEffect(
    (actions$ = inject(Actions), router = inject(Router)) => {
        return actions$.pipe(
            ofType(authActions.registerSuccess),
            tap(() => {
                router.navigateByUrl('/');
            }),
        );
    },
    { functional: true, dispatch: false },
);

export const loginEffect = createEffect(
    (
        actions$ = inject(Actions),
        authService = inject(AuthService),
        persistantService = inject(PersistantService),
    ) => {
        return actions$.pipe(
            ofType(authActions.login),
            switchMap(({ request }) => {
                return authService.login(request).pipe(
                    map((currUser: IUserRes) => {
                        // side effects
                        persistantService.setToLocalStorage(
                            authService.CURR_USER_STPRAGE_KEY,
                            currUser,
                        );

                        return authActions.loginSuccess({
                            request: currUser,
                        });
                    }),
                    catchError((err: HttpErrorResponse) => {
                        return of(
                            authActions.loginFailure({
                                errors: err?.error?.errors,
                            }),
                        );
                    }),
                );
            }),
        );
    },
    { functional: true },
);

export const redirectEffectAfterLoginSuccess = createEffect(
    (actions$ = inject(Actions), router = inject(Router)) => {
        return actions$.pipe(
            ofType(authActions.loginSuccess),
            tap(() => {
                router.navigateByUrl('/');
            }),
        );
    },
    { functional: true, dispatch: false },
);

export const getOwnAccountEffect = createEffect(
    (
        actions$ = inject(Actions),
        authService = inject(AuthService),
        persistantService = inject(PersistantService),
    ) => {
        return actions$.pipe(
            ofType(authActions.getOwnAccount),
            switchMap(() => {
                return authService.getOwnAccount().pipe(
                    tap((currUser: IUserRes) => {
                        persistantService.setToLocalStorage(
                            authService.CURR_USER_STPRAGE_KEY,
                            currUser,
                        );
                    }),
                    concatMap((currUser: IUserRes) =>
                        of(
                            authActions.isBackendResponsive({
                                isResponsive: true,
                            }),
                            authActions.getOwnAccountSuccess({
                                request: currUser,
                            }),
                        ),
                    ),
                    catchError((err: HttpErrorResponse) => {
                        const actions = [];

                        if (err.status === 401) {
                            actions.push(
                                authActions.isBackendResponsive({
                                    isResponsive: true,
                                }),
                            );
                        }

                        actions.push(
                            authActions.getOwnAccountFailure({
                                errors: err?.error?.errors,
                            }),
                        );
                        return of(...actions);
                    }),
                );
            }),
        );
    },
    { functional: true },
);

export const redirectEffectAftergetOwnAccountSuccess = createEffect(
    (actions$ = inject(Actions), router = inject(Router)) => {
        return actions$.pipe(
            ofType(authActions.getOwnAccountSuccess),
            tap(() => {
                router.navigateByUrl('/');
            }),
        );
    },
    { functional: true, dispatch: false },
);

export const logoutEffect = createEffect(
    (
        actions$ = inject(Actions),
        authService = inject(AuthService),
        persistantService = inject(PersistantService),
    ) => {
        return actions$.pipe(
            ofType(authActions.logout),
            switchMap(() => {
                return authService.logout().pipe(
                    map(() => {
                        // side effects
                        persistantService.setToLocalStorage(
                            authService.CURR_USER_STPRAGE_KEY,
                            null,
                        );

                        return authActions.logoutSuccess();
                    }),
                    catchError((err: HttpErrorResponse) => {
                        return of(
                            authActions.logoutFailure({
                                errors: err?.error?.errors,
                            }),
                        );
                    }),
                );
            }),
        );
    },
    { functional: true },
);

export const redirectEffectAftergetLogoutSuccess = createEffect(
    (actions$ = inject(Actions), router = inject(Router)) => {
        return actions$.pipe(
            ofType(authActions.logoutSuccess),
            tap(() => {
                router.navigateByUrl('login');
            }),
        );
    },
    { functional: true, dispatch: false },
);

export const updateOwnaccountEffect = createEffect(
    (
        actions$ = inject(Actions),
        authService = inject(AuthService),
        persistantService = inject(PersistantService),
    ) => {
        return actions$.pipe(
            ofType(authActions.updateOwnAccount),
            switchMap(({ user }) => {
                return authService.updateOwnAccount(user).pipe(
                    map((currUser: IUserRes) => {
                        persistantService.setToLocalStorage(
                            authService.CURR_USER_STPRAGE_KEY,
                            currUser,
                        );

                        return authActions.updateOwnAccountSuccess({
                            user: currUser,
                        });
                    }),
                    catchError((err: HttpErrorResponse) => {
                        return of(
                            authActions.updateOwnAccountFailure({
                                errors: err?.error?.errors,
                            }),
                        );
                    }),
                );
            }),
        );
    },
    { functional: true },
);
