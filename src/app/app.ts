import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './auth/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">MiniCRM</a>
        <div class="d-flex" *ngIf="isAuthenticated">
          <span class="navbar-text me-3 text-light">
            {{ userEmail }}
          </span>
          <button class="btn btn-outline-light btn-sm" (click)="onLogout()">Atsijungti</button>
        </div>
      </div>
    </nav>
    <main class="container">
      <router-outlet></router-outlet>
    </main>
  `,
  styleUrl: './app.css',
})
export class App implements OnInit, OnDestroy {
  isAuthenticated = false;
  userEmail = '';
  private userSub!: Subscription;

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.userSub = this.authService.user.subscribe(user => {
      this.isAuthenticated = !!user; // Jei user yra objektas - true, jei null - false
      if(user) {
        this.userEmail = user.email;
      }
    });
  }

  onLogout() {
    this.authService.logout();
  }

  ngOnDestroy() {
    this.userSub.unsubscribe();
  }
}