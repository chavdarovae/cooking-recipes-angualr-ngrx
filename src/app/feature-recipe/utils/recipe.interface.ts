import { IBackendErrors, IGenericListRes } from '@app/utils';

export interface IRecipeState {
    isLoading: boolean;
    validatonErrors: IBackendErrors | null;
    recipeList: IRecipeRes[] | null;
    recipeListRes: IGenericListRes<IRecipeRes> | null;
    recipe: IRecipeRes | null;
}

export interface IRecipeRes {
    id?: string;
    title: string;
    ingredients: string;
    instructions: string;
    description: string;
    image: string;
    owner: string;
    recommendList?: string[];
}

export type ICreateRecipe = Omit<IRecipeRes, 'id' | 'owner'>;
export type IUpdateRecipe = Omit<IRecipeRes, 'owner'>;

export interface IRecipeQuery {
    search?: string;
    owner?: string;
}
