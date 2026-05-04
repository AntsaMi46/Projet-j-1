import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AgentService {
  private http = inject(HttpClient);
  private url = 'http://localhost:8080/api/agents';

  currentAgent: any = null;

  login(creds: any): Observable<any> {
    return this.http.post(`${this.url}/login`, creds).pipe(
      tap((agent: any) => { this.currentAgent = agent; })
    );
  }
  getCallsByAgent(agentId: number): Observable<any[]> {
  return this.http.get<any[]>(`http://localhost:8080/api/calls/agent/${agentId}`);
}


  getById(id: number): Observable<any> { return this.http.get(`${this.url}/${id}`); }
  update(id: number, data: any): Observable<any> { return this.http.put(`${this.url}/${id}`, data); }
  delete(id: number): Observable<any> { return this.http.delete(`${this.url}/${id}`); }
}
