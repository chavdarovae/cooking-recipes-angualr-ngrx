import { TitleCasePipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    input,
    output,
} from '@angular/core';
import { ControlContainer, FormsModule, NgForm } from '@angular/forms';
import { EnumToListPipe } from '@app/utils';

@Component({
    selector: 'rcp-input-select',
    standalone: true,
    imports: [FormsModule, TitleCasePipe, EnumToListPipe],
    viewProviders: [
        {
            provide: ControlContainer,
            useExisting: NgForm,
        },
    ],
    templateUrl: './input-select.component.html',
    styleUrl: './input-select.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputSelectComponent<T> {
    // inputs
    readonly inpValue = input.required<T | undefined>();
    readonly modelName = input.required<string>();
    readonly isDisabled = input<boolean>(false);
    readonly isRequired = input<boolean>(false);
    readonly placeholder = input<string>('');
    readonly selectList = input<T[]>();
    readonly selectListEnum = input<Record<string, T>>();
    readonly selectEcceptions = input<string[]>();
    readonly label = input<string>();
    readonly pattern = input<string | RegExp>('');

    // outputs
    readonly onSelectChanged = output<T>();
    readonly onSelectFocusedOut = output<T>();
    readonly onSelectFocusedIn = output<T>();
}
