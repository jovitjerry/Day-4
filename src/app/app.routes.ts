import { Routes } from '@angular/router';
import { Products } from './products/products';
import { Contact } from './contact/contact';
import { Home } from './home/home';
import { Content } from './content/content';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'recipes',component:Products},
    {path:'contact',component:Contact},
    {path:'recipedetail/:id',component:Content}
];

