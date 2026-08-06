import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.css',
  imports: [CommonModule],
})
export class LoginComponent {
  constructor(private router: Router) {}
  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }
}
