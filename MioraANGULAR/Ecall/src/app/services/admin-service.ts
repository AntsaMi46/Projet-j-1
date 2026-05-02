import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);
  private url = 'http://localhost:8080/api/admins';

  currentUser: any = null;

  login(creds: any): Observable<any> {
    return this.http.post(`${this.url}/login`, creds).pipe(
      tap((user: any) => { this.currentUser = user; })
    );
  }

  // ── Agents ──
  getAgents(): Observable<any[]> { return this.http.get<any[]>(`${this.url}/agents`); }
  createAgent(agent: any): Observable<any> { return this.http.post(`${this.url}/agents`, agent); }
  updateAgent(id: number, agent: any): Observable<any> { return this.http.put(`${this.url}/agents/${id}`, agent); }
  deleteAgent(id: number): Observable<any> { return this.http.delete(`${this.url}/agents/${id}`); }

  // ── Admins ──
  getAdmins(): Observable<any[]> { return this.http.get<any[]>(this.url); }
  createAdmin(admin: any): Observable<any> { return this.http.post(this.url, admin); }
  updateAdmin(id: number, admin: any): Observable<any> { return this.http.put(`${this.url}/${id}`, admin); }
  deleteAdmin(id: number): Observable<any> { return this.http.delete(`${this.url}/${id}`); }

  // ── Clients ──
  getClients(): Observable<any[]> { return this.http.get<any[]>(`${this.url}/clients`); }
  updateClient(id: number, client: any): Observable<any> { return this.http.put(`${this.url}/clients/${id}`, client); }
  deleteClient(id: number): Observable<any> { return this.http.delete(`${this.url}/clients/${id}`); }
}
