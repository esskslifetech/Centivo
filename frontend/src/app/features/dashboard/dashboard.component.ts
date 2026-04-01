import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionService } from '../../core/services/transaction.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard">
      <h1 class="page-title">Welcome back, Student</h1>
      <p class="subtitle">Your spare change is making a macro-impact.</p>
      
      <div class="stats-grid">
        <div class="card stat-card">
          <label>Total Donated</label>
          <div class="value">\${{ txService.roundUpTotal() | number:'1.2-2' }}</div>
          <div class="trend">+ $0.00 this week</div>
        </div>
        <div class="card stat-card">
          <label>Round-ups pending</label>
          <div class="value">$0.00</div>
          <button (click)="txService.syncTransactions().subscribe()" class="btn-primary">Sync Now</button>
        </div>
      </div>

      <div class="transactions-section">
        <h3>Recent Transactions</h3>
        <div class="card tx-card" *ngFor="let tx of txService.transactions()">
          <div class="tx-info">
            <div class="tx-name">{{ tx.name }}</div>
            <div class="tx-date">{{ tx.date | date }}</div>
          </div>
          <div class="tx-amounts">
            <div class="tx-amount">-\${{ tx.amount }}</div>
            <div class="tx-roundup">+\${{ tx.round_up_amount }}</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-title {
      font-size: 2.5rem;
      margin-bottom: 0.5rem;
    }
    .subtitle {
      color: var(--centivo-gray-muted);
      margin-bottom: 3rem;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-bottom: 3rem;
    }
    .stat-card label {
      text-transform: uppercase;
      font-size: 0.85rem;
      letter-spacing: 1px;
      color: var(--centivo-gray-muted);
    }
    .stat-card .value {
      font-family: var(--centivo-font-display);
      font-size: 3.5rem;
      color: var(--centivo-amber);
      margin: 1rem 0;
    }
    .stat-card .trend {
      font-size: 0.9rem;
      color: var(--centivo-sage);
    }
    .transactions-section h3 {
      font-size: 1.5rem;
      margin-bottom: 1.5rem;
    }
    .tx-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      padding: 1rem 1.5rem;
    }
    .tx-name { font-weight: 600; }
    .tx-date { font-size: 0.85rem; color: var(--centivo-gray-muted); }
    .tx-amounts { text-align: right; }
    .tx-amount { font-size: 0.9rem; color: var(--centivo-charcoal); }
    .tx-roundup { font-weight: 700; color: var(--centivo-amber); }
  `]
})
export class DashboardComponent implements OnInit {

  constructor(public txService: TransactionService) {}

  ngOnInit() {
    this.txService.loadAll();
  }
}
