import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private apiUrl = `${environment.apiUrl}/transactions`;
  transactions = signal<any[]>([]);
  roundUpTotal = signal<number>(0);

  constructor(private http: HttpClient) {}

  syncTransactions(): Observable<any> {
    return this.http.post(`${this.apiUrl}/sync`, {}).pipe(
      tap(() => this.loadAll())
    );
  }

  loadAll() {
    this.http.get<any[]>(`${this.apiUrl}/`).subscribe(txs => this.transactions.set(txs));
    this.http.get<any>(`${this.apiUrl}/round-ups`).subscribe(res => this.roundUpTotal.set(res.total_round_up));
  }
}
