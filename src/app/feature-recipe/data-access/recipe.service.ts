import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IGenericListRes, UtilService } from '@app/utils';
import { environment } from '@env/environment';
import { Observable } from 'rxjs';
import {
    ICreateRecipe,
    IRecipeRes,
    IUpdateRecipe,
} from '../utils/recipe.interface';
import { RecipeQuery } from '../utils/recipe.models';

@Injectable({
    providedIn: 'root',
})
export class RecipeService {
    //auxiliary variables
    private readonly RECIPE_API_URL = environment.backendUrl + '/api/recipes';

    // services
    private http = inject(HttpClient);
    private utilService = inject(UtilService);

    getAllRecipes(query: RecipeQuery): Observable<IGenericListRes<IRecipeRes>> {
        const params =
            this.utilService.transformQueryIntoParams<RecipeQuery>(query);
        return this.http.get<IGenericListRes<IRecipeRes>>(this.RECIPE_API_URL, {
            params,
        });
    }

    getRecipeById(recipeId: string): Observable<IRecipeRes> {
        return this.http.get<IRecipeRes>(`${this.RECIPE_API_URL}/${recipeId}`);
    }

    create(newRecipe: ICreateRecipe): Observable<IRecipeRes> {
        return this.http.post<IRecipeRes>(this.RECIPE_API_URL, newRecipe);
    }

    update(updatedRecipe: IUpdateRecipe) {
        return this.http.put<IRecipeRes>(
            `${this.RECIPE_API_URL}/${updatedRecipe.id}`,
            updatedRecipe,
        );
    }

    recommend(id?: string) {
        return this.http.get<IRecipeRes>(
            `${this.RECIPE_API_URL}/${id}/recommend`,
        );
    }

    delete(id?: string) {
        return this.http.delete<any>(`${this.RECIPE_API_URL}/${id}`);
    }
}
