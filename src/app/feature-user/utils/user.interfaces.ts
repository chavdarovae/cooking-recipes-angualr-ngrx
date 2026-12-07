import {
    IBackendErrors,
    IGenericListRes,
    IUserRes,
    UserRolesEnum,
} from '@app/utils';

export interface IUserState {
    isLoading: boolean;
    validatonErrors: IBackendErrors | null;
    userList: IUserRes[] | null;
    userListRes: IGenericListRes<IUserRes> | null;
    user: IUserRes | null;
}

export interface IUserQuery {
    search?: string;
    role?: UserRolesEnum;
}
