import { IBackendErrors, IUserRes } from '@app/utils';

export interface IAuthStateInterface {
    isSubmitting: boolean;
    currentUser: IUserRes | null | undefined;
    isLoading: boolean;
    validatonErrors: IBackendErrors | null;
    isBackendResponsive: boolean;
}
