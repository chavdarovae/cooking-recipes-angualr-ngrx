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
import {
    combineLatest,
    delay,
    distinctUntilChanged,
    filter,
    map,
    Subject,
    take,
    takeUntil,
} from 'rxjs';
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
    });

    private readonly destroy$ = new Subject<void>();

    ngOnInit(): void {
        this.store$
            .pipe(
                map(({ isBackendResponsive }) => isBackendResponsive),
                distinctUntilChanged(),
                filter((responsive: boolean) => !responsive),
                delay(60000),
                take(1),
                takeUntil(this.destroy$),
            )
            .subscribe(() => {
                this.store.dispatch(authActions.getOwnAccount());
            });
    }

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }
}
