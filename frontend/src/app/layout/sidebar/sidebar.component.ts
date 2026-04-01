import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="sidebar">
      <div class="logo">
        <h1>Centivo</h1>
      </div>
      <nav>
        <ul>
          <li><a routerLink="/dashboard" routerLinkActive="active">Dashboard</a></li>
          <li><a routerLink="/transactions" routerLinkActive="active">Transactions</a></li>
          <li><a routerLink="/causes" routerLinkActive="active">Causes</a></li>
          <li><a routerLink="/impact" routerLinkActive="active">Impact</a></li>
        </ul>
      </nav>
      <div class="user-profile">
        <span>Student User</span>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 260px;
      height: 100vh;
      background-color: var(--centivo-charcoal);
      color: var(--centivo-white);
      padding: 2rem;
      display: flex;
      flex-direction: column;
      position: fixed;
    }
    .logo h1 {
      color: var(--centivo-amber);
      margin-bottom: 3rem;
      font-size: 2rem;
    }
    nav ul {
      list-style: none;
      padding: 0;
    }
    nav li {
      margin-bottom: 1rem;
    }
    nav a {
      color: var(--centivo-gray-muted);
      text-decoration: none;
      font-size: 1.1rem;
      transition: color 0.2s;
    }
    nav a.active, nav a:hover {
      color: var(--centivo-white);
    }
    .user-profile {
      margin-top: auto;
      padding-top: 1rem;
      border-top: 1px solid rgba(255,255,255,0.1);
      color: var(--centivo-amber);
    }
  `]
})
export class SidebarComponent {}
