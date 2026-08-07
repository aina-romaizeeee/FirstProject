import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule, Router } from "@angular/router";

@Component({
  selector: 'app-animation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './animation.html',
  styleUrl: './animation.css',
})
export class HomeAnimationComponent {
  isShown = signal(false);
  toggle() {
    this.isShown.update((isShown) => !isShown);
  }
  @Input() activePage: string = 'home';
  @Output() navigate = new EventEmitter<string>();
  isActive:any
  typeView:any = 'home'
  router = inject(Router);
  goTo(page: string) {
    this.navigate.emit(page);
  }
  currentView(type:any){
    this.typeView = type
    console.log(this.typeView)
  }
//   document.documentElement.style.setPropety('--animate-duration', '2s');
// document.documentElement.style.setPropert('--animate-duration', '.5s');

}
