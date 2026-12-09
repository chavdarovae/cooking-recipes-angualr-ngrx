import {
    ChangeDetectionStrategy,
    Component,
    input,
    model,
    output,
} from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-modal',
    templateUrl: './modal.component.html',
    styleUrl: './modal.component.scss',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [RouterModule],
})
export class ModalComponent {
    // inputs
    readonly entity = input<string>();
    readonly show = model<boolean>(false);

    // outputs
    readonly close = output<boolean>();

    protected onClose(confirmation?: boolean) {
        this.close.emit(!!confirmation);
        this.show.set(false);
    }
}
