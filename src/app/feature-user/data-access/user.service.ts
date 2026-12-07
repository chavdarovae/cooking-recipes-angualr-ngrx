import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
    ICreateUser,
    IGenericListRes,
    IUpdateUser,
    IUserRes,
    UtilService,
} from '@app/utils';
import { environment } from '@env/environment.development';
import { IUserQuery } from '../utils/user.interfaces';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class UserService {
    // constants
    private USER_API_URL = environment.backendUrl + '/api/users/accounts';

    // services
    private http = inject(HttpClient);
    private utilService = inject(UtilService);

    getAllUsers(query: IUserQuery): Observable<IGenericListRes<IUserRes>> {
        const params =
            this.utilService.transformQueryIntoParams<IUserQuery>(query);
        return this.http.get<IGenericListRes<IUserRes>>(this.USER_API_URL, {
            params,
        });
    }

    getUserById(userId: string): Observable<IUserRes> {
        return this.http.get<IUserRes>(this.USER_API_URL + '/' + userId);
    }

    create(newUser: ICreateUser): Observable<IUserRes> {
        return this.http.post<IUserRes>(this.USER_API_URL, newUser);
    }

    delete(userId: string): Observable<IUserRes> {
        return this.http.delete<IUserRes>(this.USER_API_URL + '/' + userId);
    }

    updatetUserById(updatedUser: IUpdateUser): Observable<IUserRes> {
        return this.http.put<IUserRes>(
            this.USER_API_URL + '/' + updatedUser.id,
            updatedUser,
        );
    }
}
