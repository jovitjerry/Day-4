import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private http: HttpClient) { }

  getRecipes() {
    return this.http.get('https://dummyjson.com/recipes?limit=50');
  }

  getRecipeById(id: string) {
    return this.http.get(`https://dummyjson.com/recipes/${id}`);
  }
}
