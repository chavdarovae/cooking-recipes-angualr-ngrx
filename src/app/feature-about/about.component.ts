import { Store } from '@ngrx/store';
import {
    ChangeDetectionStrategy,
    Component,
    inject,
    OnInit,
} from '@angular/core';

@Component({
    selector: 'rcp-about',
    templateUrl: './about.component.html',
    styleUrl: './about.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent implements OnInit {
    private store = inject(Store);

    ngOnInit(): void {
        // setTimeout(() => {
        //     if (!this.authService.isBackendResponsive()) {
        //         this.authService.getOwnAccount().subscribe();
        //     }
        // }, 60000);
    }
}
