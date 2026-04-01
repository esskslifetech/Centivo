import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="auth-page">
      <div class="card auth-card">
        <h1>Welcome Back</h1>
        <p>Login to your Centivo account</p>
        
        <form (submit)="onSubmit($event)">
          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="email" name="email" required>
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" [(ngModel)]="password" name="password" required>
          </div>
          <button type="submit" class="btn-primary w-full">Login</button>
        </form>
        
        <p class="auth-footer">
          Don't have an account? <a routerLink="/auth/register">Register</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background-color: var(--centivo-cream);
    }
    .auth-card {
      width: 100%;
      max-width: 400px;
      padding: 3rem;
      text-align: center;
    }
    .auth-card h1 {
      margin-bottom: 0.5rem;
    }
    .auth-card p {
      color: var(--centivo-gray-muted);
      margin-bottom: 2rem;
    }
    .form-group {
      text-align: left;
      margin-bottom: 1.5rem;
    }
    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-size: 0.9rem;
    }
    .form-group input {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: var(--centivo-radius-sm);
    }
    .w-full { width: 100%; }
    .auth-footer {
      margin-top: 2rem;
      font-size: 0.9rem;
    }
    .auth-footer a {
      color: var(--centivo-amber);
      font-weight: 600;
    }
  `]
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private auth: AuthService) {}

  onSubmit(event: Event) {
    event.preventDefault();
    const formData = new FormData();
    formData.append('username', this.email);
    formData.append('password', this.password);
    this.auth.login(formData).subscribe({
      error: (err) => alert('Login failed')
    });
  }
}
