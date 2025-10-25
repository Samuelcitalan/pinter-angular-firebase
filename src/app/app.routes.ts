import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AddPostComponent } from './pages/add-post/add-post.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'add', component: AddPostComponent },
  { path: '**', redirectTo: '' } // redirige rutas desconocidas al home
];
