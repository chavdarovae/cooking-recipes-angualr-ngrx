import { Store } from '@ngrx/store';
import {
    ChangeDetectionStrategy,
    Component,
    inject,
    OnInit,
} from '@angular/core';
import {
    authActions,
    selectIsBackendResponsive,
    selectIsLoading,
} from '@app/data-access';
import { combineLatest, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
    selector: 'rcp-about',
    templateUrl: './about.component.html',
    styleUrl: './about.component.scss',
    standalone: true,
    imports: [AsyncPipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent implements OnInit {
    private store = inject(Store);

    // store state
    protected store$ = combineLatest({
        isLoading: this.store.select(selectIsLoading),
        isBackendResponsive: this.store.select(selectIsBackendResponsive),
    }).pipe(
        tap((res) => {
            console.log(res);
        }),
    );

    ngOnInit(): void {
        // setTimeout(() => {
        //     if (!this.store.select(selectIsBackendResponsive)) {
        //         this.store.dispatch(authActions.getOwnAccount());
        //     }
        // }, 60000);
    }
}
