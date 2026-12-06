import { MetaDataReqModel } from '@app/utils/models/generic.models';
import {
    ICreateRecipe,
    IRecipeQuery,
    IRecipeRes,
    IUpdateRecipe,
} from './recipe.interface';

export class RecipeCreateEditModel {
    id?: string;
    title?: string;
    ingredients?: string;
    instructions?: string;
    description?: string;
    image?: string;
    owner?: string;
    recommendList?: string[];

    constructor(recipeDto?: IRecipeRes | null) {
        this.id = recipeDto?.id;
        this.title = recipeDto?.title;
        this.ingredients = recipeDto?.ingredients;
        this.instructions = recipeDto?.instructions;
        this.description = recipeDto?.description;
        this.image = recipeDto?.image;
        this.owner = recipeDto?.owner;
        this.recommendList = recipeDto?.recommendList;
    }

    toCreateDTO(): ICreateRecipe {
        return {
            title: this.title!,
            ingredients: this.ingredients!,
            instructions: this.instructions!,
            description: this.description!,
            image: this.image!,
        };
    }

    toUpdateDTO(): IUpdateRecipe {
        return {
            id: this.id!,
            title: this.title!,
            ingredients: this.ingredients!,
            instructions: this.instructions!,
            description: this.description!,
            image: this.image!,
        };
    }
}

export class RecipeQuery extends MetaDataReqModel {
    constructor(
        public search?: string,
        public owner?: string,
        page?: string | number,
        pageSize?: string | number,
        sort?: string,
    ) {
        super(page, pageSize, sort);
    }
}
