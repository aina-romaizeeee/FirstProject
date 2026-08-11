// app.routes.ts
import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { InboxComponent } from './components/inbox/inbox';
import { HelpComponent } from './components/help/help';
import { AccountComponent } from './components/account/account';
import { LoginComponent } from './components/login/login';
import { HomeAnimationComponent } from './components/home/animation/animation';
import { ProductsComponent } from './components/products/products';


export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },

  { path: 'dashboard', component: DashboardComponent },
  { path: 'inbox', component: InboxComponent },
  { path: 'help', component: HelpComponent },
  { path: 'account', component: AccountComponent },
  { path: 'login', component: LoginComponent },
  { path: 'home/animation', component: HomeAnimationComponent },
  { path: 'products', component: ProductsComponent }
];
