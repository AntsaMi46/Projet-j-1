import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AgentService } from '../../services/agent-service';

@Component({
  selector: 'app-agent-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './agent-home.html',
  styleUrl: './agent-home.css'
})
export class AgentHome implements OnInit {
  private router = inject(Router);
  private http = inject(HttpClient);
  private agentService = inject(AgentService);
  private cdr = inject(ChangeDetectorRef);

  agent: any = null;
  activeMenu: 'home' | 'appels' = 'home';
  appels: any[] = [];

  ngOnInit() {
    this.agent = this.agentService.currentAgent;
    if (!this.agent) {
      this.router.navigate(['/agent']);
    }
  }

  goToInformation() {
    this.router.navigate(['/agent-dashboard']);
  }

  showAppels() {
    this.activeMenu = 'appels';
    this.http.get<any[]>('http://localhost:8080/api/calls').subscribe({
      next: (data) => { this.appels = data; this.cdr.detectChanges(); },
      error: () => {}
    });
  }

  updateStatus(id: number, status: string) {
    this.http.put(`http://localhost:8080/api/calls/${id}/status?status=${status}`, {}).subscribe({
      next: () => { this.showAppels(); },
      error: () => {}
    });
  }

  deconnexion() {
    this.agentService.currentAgent = null;
    this.router.navigate(['/agent']);
  }
}
