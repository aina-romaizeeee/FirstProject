import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule, Router } from "@angular/router";

@Component({
  standalone: true,
  selector: 'app-sidebar',
  imports: [CommonModule, RouterOutlet, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class SidebarComponent {
  @Input() activePage: string = 'inbox';
  @Output() navigate = new EventEmitter<string>();

   isActive:any
   typeView:any = 'inbox'



   
  router = inject(Router);
   
  goTo(page: string) {
    this.navigate.emit(page);
  }

  currentView(type:any){
    this.typeView = type
    console.log(this.typeView)
  }


}
