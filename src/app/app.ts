// src/app/app.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule],
  template: `
  <header>
    <nav class="navbar">
      <div class="container">
        <h1 class="logo">Portfolio</h1>
        <ul class="nav-links">
          <li><a routerLink="" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a></li>
          <li><a routerLink="hobbies" routerLinkActive="active">Hobbies</a></li>
          <li><a routerLink="contact" routerLinkActive="active">Contact</a></li>
        </ul>
      </div>
    </nav>
  </header>

  <main>
    <router-outlet></router-outlet>
  </main>

  <footer>
    <div class="container">
      <p>&copy; 2025 Gee Sin Rou. All rights reserved.</p>
    </div>
  </footer>
  `,
  styleUrls: ['./app.css'], // Optional: you can move your CSS here or use global styles.css
})
export class AppComponent {}
