import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlaidService } from '../../../core/services/plaid.service';

@Component({
  selector: 'app-plaid-connect',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="connect-container card">
      <h2>Connect your bank</h2>
      <p>Centivo uses Plaid to securely connect to your bank and calculate round-ups.</p>
      
      <button (click)="onConnect()" class="btn-primary" [disabled]="loading">
        {{ loading ? 'Opening Link...' : 'Connect Bank Account' }}
      </button>
      
      <p class="security-note">
        Your credentials are Nunca stored by Centivo.
      </p>
    </div>
  `,
  styles: [`
    .connect-container {
      text-align: center;
      max-width: 500px;
      margin: 2rem auto;
      padding: 3rem;
    }
    h2 { margin-bottom: 1rem; }
    p { color: var(--centivo-gray-muted); margin-bottom: 2rem; }
    .security-note { font-size: 0.8rem; margin-top: 2rem; }
  `]
})
export class PlaidConnectComponent implements OnInit {
  loading = false;

  constructor(private plaid: PlaidService) {}

  ngOnInit(): void {}

  onConnect() {
    this.loading = true;
    this.plaid.getLinkToken().subscribe({
      next: (res: any) => {
        this.plaid.openPlaidLink(res.link_token, (public_token, metadata) => {
          this.plaid.exchangePublicToken(public_token, metadata.institution.name).subscribe({
            next: () => {
              alert('Bank connected successfully!');
              this.loading = false;
            },
            error: () => {
              alert('Failed to connect bank');
              this.loading = false;
            }
          });
        });
      },
      error: () => {
        alert('Failed to get link token');
        this.loading = false;
      }
    });
  }
}
