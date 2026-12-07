import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IRecipeRes } from '@app/feature-recipe/utils/recipe.interface';

@Component({
    selector: 'rcp-card',
    templateUrl: './card.component.html',
    styleUrl: './card.component.scss',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [RouterLink],
})
export class CardComponent {
    readonly recipe = input<IRecipeRes>();
}
