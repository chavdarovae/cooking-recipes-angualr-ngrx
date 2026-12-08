import {
    IBackendErrors,
    ILoginUser,
    IRegisterUser,
    IUserRes,
} from '@app/utils';
import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const authActions = createActionGroup({
    source: 'authActions',
    events: {
        register: props<{ request: IRegisterUser }>(),
        registerSuccess: props<{ request: IUserRes }>(),
        registerFailure: props<{ errors: IBackendErrors }>(),

        login: props<{ request: ILoginUser }>(),
        loginSuccess: props<{ request: IUserRes }>(),
        loginFailure: props<{ errors: IBackendErrors }>(),

        getOwnAccount: emptyProps(),
        getOwnAccountSuccess: props<{ request: IUserRes }>(),
        getOwnAccountFailure: props<{ errors: IBackendErrors }>(),

        logout: emptyProps(),
        logoutSuccess: emptyProps(),
        logoutFailure: props<{ errors: IBackendErrors }>(),

        isBackendResponsive: props<{ isResponsive: boolean }>(),
    },
});
