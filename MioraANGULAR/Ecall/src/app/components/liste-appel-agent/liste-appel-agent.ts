import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { AgentService } from '../../services/agent-service';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-liste-appel-agent',
  standalone: true,
  imports: [CommonModule, DatePipe],   // ← nécessaire pour *ngFor et |date
  templateUrl: './liste-appel-agent.html',
  styleUrls: ['./liste-appel-agent.css']
})
export class ListeAppelAgentComponent implements OnInit {
  appels: any[] = [];

  constructor(private agentService: AgentService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    const agent = this.agentService.currentAgent || JSON.parse(localStorage.getItem('currentAgent') || '{}');
    if (agent?.id) {
      this.agentService.getCallsByAgent(agent.id).subscribe({
        next: (data) => { this.appels = data; this.cdr.detectChanges(); },
        error: (err) => console.error('Erreur récupération appels agent', err)
      });
    }
  }
}
