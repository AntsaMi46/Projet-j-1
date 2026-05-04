import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  private httpClient =inject(HttpClient);
  private apiUrl='http://localhost:8080/api/clients';
  currentUser: any = null;

  constructor() {
  const stored = localStorage.getItem('currentUser');
  if (stored) {
    this.currentUser = JSON.parse(stored);
  }
}

  sinscrire(clientData:any):Observable<any>{
    return this.httpClient.post<any>(`${this.apiUrl}/register`,clientData);

  }
  login(credentials:any):Observable<any>{
    return this.httpClient.post<any>(`${this.apiUrl}/login`,credentials).pipe(
      tap((user: any)=>{this.currentUser = user;
         localStorage.setItem('currentUser', JSON.stringify(user));
      })
    );
  }
}
