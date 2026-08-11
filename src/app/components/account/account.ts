import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Popup } from '../popup/popup';

@Component({
  standalone: true,
  selector: 'app-account',
  imports: [CommonModule, Popup],
  templateUrl: './account.html',
  styleUrl: './account.css',
})

export class AccountComponent {
  popupMessage = 'Hi, Login yet?';
  onPopupClosed() {
    this.popupMessage = '';
  }
}