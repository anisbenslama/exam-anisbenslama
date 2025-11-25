
import { Routes } from '@angular/router';
import { PostListComponent } from './components/post-list/post-list';
import { PostItemComponent } from './components/post-item/post-item';
import { Login } from './components/login/login';

export const routes: Routes = [
  { path: '', component: PostListComponent },
  { path: 'post/:id', component: PostItemComponent },
  { path: 'login', component: Login },
];


