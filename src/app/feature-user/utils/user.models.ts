import { ICreateUser, IUpdateUser, IUserRes, UserRolesEnum } from '@app/utils';
import { MetaDataReqModel } from '@app/utils/models/generic.models';

export class UserCreateEditModel {
    id?: string;
    username?: string;
    email?: string;
    password?: string;
    role?: UserRolesEnum;

    constructor(userDTO?: IUserRes | null) {
        this.id = userDTO?.id;
        this.username = userDTO?.username;
        this.email = userDTO?.email;
        this.role = userDTO?.role ?? UserRolesEnum.USER;
    }

    toCreateDTO(): ICreateUser {
        return {
            username: this.username!,
            email: this.email!,
            password: this.password!,
            role: this.role!,
        };
    }

    toUpdateDTO(): IUpdateUser {
        return {
            id: this.id!,
            username: this.username!,
            email: this.email!,
            role: this.role!,
        };
    }
}

export class UserQuery extends MetaDataReqModel {
    role?: UserRolesEnum;

    constructor(
        public search?: string,
        role?: string,
        page?: string | number,
        pageSize?: string | number,
        sort?: string,
    ) {
        super(page, pageSize, sort);
        this.role = role as UserRolesEnum;
    }
}
