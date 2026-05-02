import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  private httpClient =inject(HttpClient);

  private apiUrl='http://localhost:8080/api/clients';

  sinscrire(clientData:any):Observable<any>{
    return this.httpClient.post<any>(`${this.apiUrl}/register`,clientData);

  }
  login(credentials:any):Observable<any>{
    return this.httpClient.post<any>(`${this.apiUrl}/login`,credentials);
  }
}
