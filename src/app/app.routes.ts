import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Tab1 } from './tab1/tab1';
import { Tab2 } from './tab2/tab2';
import { Tab3 } from './tab3/tab3';
import { Auth } from './auth/auth';
import { LayoutComponent } from './layout/layout';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: Home },
      { path: 'tab1', component: Tab1 },
      { path: 'tab2', component: Tab2 },
      { path: 'tab3', component: Tab3 },
      { path: 'auth', component: Auth }
    ]
  }
];
