import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

declare var Plaid: any;

@Injectable({
  providedIn: 'root'
})
export class PlaidService {
  private apiUrl = `${environment.apiUrl}/plaid`;

  constructor(private http: HttpClient) {}

  getLinkToken(): Observable<any> {
    return this.http.post(`${this.apiUrl}/link/token`, {});
  }

  exchangePublicToken(public_token: string, institution_name: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/exchange`, { public_token, institution_name });
  }

  openPlaidLink(linkToken: string, callback: (public_token: string, metadata: any) => void) {
    const handler = Plaid.create({
      token: linkToken,
      onSuccess: (public_token: string, metadata: any) => {
        callback(public_token, metadata);
      },
      onExit: (err: any, metadata: any) => {
        if (err != null) {
          console.error(err);
        }
      },
    });
    handler.open();
  }
}
