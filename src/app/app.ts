import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './components/sidebar/sidebar';
import { NavbarComponent } from './components/navbar/navbar';
import { DashboardComponent } from './components/dashboard/dashboard';
import { InboxComponent } from './components/inbox/inbox';
import { HelpComponent } from './components/help/help';
import { AccountComponent } from './components/account/account';
import { RouterOutlet } from "@angular/router";
import { LoginComponent } from './components/login/login';
import { HomeAnimationComponent } from './components/home/animation/animation';
import { ProductsComponent } from './components/products/products';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    NavbarComponent,
    RouterOutlet,
],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

export class AppComponent {
  activePage: string = 'inbox';

  navigateTo(page: string) {
    this.activePage = page;
  }
}
