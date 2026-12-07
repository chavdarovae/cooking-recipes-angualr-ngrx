import { createActionGroup, emptyProps, props } from '@ngrx/store';
import {
    IBackendErrors,
    ICreateUser,
    IGenericListRes,
    IUpdateUser,
    IUserRes,
} from '@app/utils';
import { IUserQuery } from '../utils/user.interfaces';

export const userActions = createActionGroup({
    source: 'userActions',
    events: {
        getAllUsers: props<{ query: IUserQuery }>(),
        getAllUsersSuccess: props<{
            userListRes: IGenericListRes<IUserRes>;
        }>(),
        getAllUsersFailure: props<{ errors: IBackendErrors }>(),

        getUserById: props<{ userId: string }>(),
        getUserByIdSuccess: props<{ user: IUserRes }>(),
        getUserByIdFailure: props<{ errors: IBackendErrors }>(),

        updateUserById: props<{ user: IUpdateUser }>(),
        updateUserByIdSuccess: props<{ user: IUserRes }>(),
        updateUserByIdFailure: props<{ errors: IBackendErrors }>(),

        createUser: props<{ user: ICreateUser }>(),
        createUserSuccess: props<{ user: IUserRes }>(),
        createUserFailure: props<{ errors: IBackendErrors }>(),

        deleteUser: props<{ userId: string }>(),
        deleteUserSuccess: emptyProps(),
        deleteUserFailure: props<{ errors: IBackendErrors }>(),
    },
});
