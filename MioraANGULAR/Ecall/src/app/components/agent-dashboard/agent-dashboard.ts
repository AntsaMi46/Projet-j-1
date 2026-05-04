import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AgentService } from '../../services/agent-service';

@Component({
  selector: 'app-agent-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './agent-dashboard.html',
  styleUrl: './agent-dashboard.css'
})
export class AgentDashboard implements OnInit {
  private agentService = inject(AgentService);
  private router = inject(Router);

  agent: any = null;
  editMode = false;
  editData: any = {};
  notification = { message: '', type: '' };
  showDeleteConfirm = false;

  ngOnInit() {
    // Récupère l'agent connecté depuis le service
    this.agent = this.agentService.currentAgent;
    if (!this.agent) {
      this.router.navigate(['/agent']);
      return;
    }
    this.editData = { ...this.agent };
  }

  toggleEdit() {
    this.editMode = !this.editMode;
    this.editData = { ...this.agent };
  }

  saveChanges() {
    this.agentService.update(this.agent.id, this.editData).subscribe({
      next: (updated) => {
        this.agent = updated;
        this.agentService.currentAgent = updated;
        this.editData = { ...updated };
        this.editMode = false;
        this.notify('Informations mises à jour !', 'success');
      },
      error: () => this.notify('Erreur lors de la mise à jour.', 'error')
    });
  }

  confirmDelete() { this.showDeleteConfirm = true; }

  deleteAccount() {
    this.agentService.delete(this.agent.id).subscribe({
      next: () => {
        this.agentService.currentAgent = null;
        this.router.navigate(['/agent']);
      },
      error: () => this.notify('Erreur lors de la suppression.', 'error')
    });
  }

  notify(message: string, type: string) {
    this.notification = { message, type };
    setTimeout(() => this.notification = { message: '', type: '' }, 3000);
  }

  deconnexion() {
    this.agentService.currentAgent = null;
    this.router.navigate(['/agent']);
  }
  retour() {
    this.router.navigate(['/agent-home']);
  }
}
