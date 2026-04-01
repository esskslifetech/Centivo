import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="auth-page">
      <div class="card auth-card">
        <h1>Join Centivo</h1>
        <p>Start turning your spare change into impact</p>
        
        <form (submit)="onSubmit($event)">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" [(ngModel)]="fullName" name="fullName" required>
          </div>
          <div class="form-group">
            <label>University</label>
            <input type="text" [(ngModel)]="university" name="university">
          </div>
          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="email" name="email" required>
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" [(ngModel)]="password" name="password" required>
          </div>
          <button type="submit" class="btn-primary w-full">Register</button>
        </form>
        
        <p class="auth-footer">
          Already have an account? <a routerLink="/auth/login">Login</a>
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
      max-width: 450px;
      padding: 3rem;
      text-align: center;
    }
    .form-group {
      text-align: left;
      margin-bottom: 1.25rem;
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
export class RegisterComponent {
  fullName = '';
  university = '';
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit(event: Event) {
    event.preventDefault();
    const userData = {
      full_name: this.fullName,
      university: this.university,
      email: this.email,
      password: this.password
    };
    this.auth.register(userData).subscribe({
      next: () => this.router.navigate(['/auth/login']),
      error: (err) => alert('Registration failed')
    });
  }
}
