import { UserRolesEnum } from '../enums/user.enums';

export interface IUserRes {
    id: string;
    username: string;
    email: string;
    role: UserRolesEnum;
}

export type IUpdateUser = IUserRes;
export type ICreateUser = Omit<IUserRes, 'id'> & { password: string };
export type ILoginUser = Required<Pick<ICreateUser, 'email' | 'password'>>;
export type IRegisterUser = Required<
    Pick<ICreateUser, 'email' | 'password' | 'username'>
>;
