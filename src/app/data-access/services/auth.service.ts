import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { ILoginUser, IRegisterUser, IUpdateUser, IUserRes } from '@app/utils';
import { environment } from '@env/environment';

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    // services
    private http = inject(HttpClient);

    // auxiliary varibles
    private AUTH_API_URL = environment.backendUrl + '/api/users';

    getOwnAccount(): Observable<IUserRes> {
        return this.http.get<IUserRes>(this.AUTH_API_URL + '/ownAccount');
    }

    updateOwnAccount(ownAccount: IUpdateUser): Observable<IUserRes> {
        return this.http.put<IUserRes>(
            this.AUTH_API_URL + '/ownAccount',
            ownAccount,
        );
    }

    register(registerData: IRegisterUser): Observable<IUserRes> {
        return this.http.post<IUserRes>(
            this.AUTH_API_URL + '/register',
            registerData,
        );
    }

    login(loginData: ILoginUser): Observable<IUserRes> {
        return this.http.post<IUserRes>(
            this.AUTH_API_URL + '/login',
            loginData,
        );
    }

    logout(): Observable<null> {
        return this.http.get<null>(this.AUTH_API_URL + '/logout');
    }
}
