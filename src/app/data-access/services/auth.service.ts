import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import {
    CURR_USER_STPRAGE_KEY,
    ILoginUser,
    IRegisterUser,
    IUpdateUser,
    IUserRes,
} from '@app/utils';
import { environment } from '@env/environment';

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    // services
    private http = inject(HttpClient);

    // main entity
    private currUser = signal<IUserRes | null | undefined>(undefined);
    currUserSig = computed(() => this.currUser());
    currUserSotrageKey = CURR_USER_STPRAGE_KEY;

    // auxiliary varibles
    private authApiUrl = environment.backendUrl + '/api/users';

    constructor() {
        const storedCurrUser = JSON.parse(
            localStorage.getItem(this.currUserSotrageKey) as string,
        );
        this.setCurrUser(storedCurrUser);
    }

    getOwnAccount(): Observable<IUserRes> {
        return this.http.get<IUserRes>(this.authApiUrl + '/ownAccount');
    }

    updateOwnAccount(ownAccount: IUpdateUser): Observable<IUserRes> {
        return this.http.put<IUserRes>(
            this.authApiUrl + '/ownAccount',
            ownAccount,
        );
    }

    register(registerData: IRegisterUser): Observable<IUserRes> {
        return this.http.post<IUserRes>(
            this.authApiUrl + '/register',
            registerData,
        );
    }

    login(loginData: ILoginUser): Observable<IUserRes> {
        return this.http.post<IUserRes>(this.authApiUrl + '/login', loginData);
    }

    logout(): Observable<null> {
        return this.http.get<null>(this.authApiUrl + '/logout');
    }

    setCurrUserAsGuest() {
        this.setCurrUser(null);
    }

    setCurrUser(user: IUserRes | null) {
        this.currUser.set(user);
        localStorage.setItem(this.currUserSotrageKey, JSON.stringify(user));
    }
}
