import { Routes } from '@angular/router';
import { Blog } from './blog/blog';
import { About } from './about/about';
import { Error } from './error/error';
import { Home } from './home/home';


export const routes: Routes = [
  { path: '', redirectTo: 'adasa', pathMatch: 'full' },
  { path: 'adasa',component:Home },
  { path: 'blog', component: Blog  },
  { path: 'about', component: About},
  { path: '**', component:Error , title:"error"}
];
