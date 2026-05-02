import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminService } from '../../services/admin-service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard implements OnInit {
  private adminService = inject(AdminService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  activeTab: 'agents' | 'admins' | 'clients' = 'agents';

  agents: any[] = [];
  admins: any[] = [];
  clients: any[] = [];

  newAgent = { name: '', email: '', password: '' };
  newAdmin = { email: '', password: '' };

  editingAgent: any = null;
  editingAdmin: any = null;
  editingClient: any = null;

  //modale de confirmation suppression
  deleteModal: { show: boolean; type: string; id: number | null; label: string } = {
    show: false, type: '', id: null, label: ''
  };

  notification = { message: '', type: '' };

  ngOnInit() {
    this.loadAgents();
    this.loadAdmins();
    this.loadClients();
  }

  loadAgents() {
    this.adminService.getAgents().subscribe({ next: (d) => { this.agents = d; this.cdr.detectChanges(); }, error: () => {} });
  }
  loadAdmins() {
    this.adminService.getAdmins().subscribe({ next: (d) => { this.admins = d; this.cdr.detectChanges(); }, error: () => {} });
  }
  loadClients() {
    this.adminService.getClients().subscribe({ next: (d) => { this.clients = d; this.cdr.detectChanges(); }, error: () => {} });
  }

  //AGENT
  addAgent() {
    if (!this.newAgent.name || !this.newAgent.email || !this.newAgent.password) return;
    this.adminService.createAgent(this.newAgent).subscribe({
      next: () => { this.loadAgents(); this.newAgent = { name: '', email: '', password: '' }; this.notify('Agent créé avec succès !', 'success'); },
      error: () => this.notify('Erreur lors de la création.', 'error')
    });
  }

  startEditAgent(agent: any) { this.editingAgent = { ...agent }; }
  saveEditAgent() {
    this.adminService.updateAgent(this.editingAgent.id, this.editingAgent).subscribe({
      next: () => { this.loadAgents(); this.editingAgent = null; this.notify('Agent modifié !', 'success'); },
      error: () => this.notify('Erreur de modification.', 'error')
    });
  }

  confirmDelete(type: string, id: number, label: string) {
    this.deleteModal = { show: true, type, id, label };
  }

  cancelDelete() {
    this.deleteModal = { show: false, type: '', id: null, label: '' };
  }

  executeDelete() {
    const { type, id } = this.deleteModal;
    if (!id) return;
    this.deleteModal = { show: false, type: '', id: null, label: '' };

    if (type === 'agent') {
      this.adminService.deleteAgent(id).subscribe({ next: () => { this.loadAgents(); this.notify('Agent supprimé.', 'success'); } });
    } else if (type === 'admin') {
      this.adminService.deleteAdmin(id).subscribe({ next: () => { this.loadAdmins(); this.notify('Admin supprimé.', 'success'); } });
    } else if (type === 'client') {
      this.adminService.deleteClient(id).subscribe({ next: () => { this.loadClients(); this.notify('Client supprimé.', 'success'); } });
    }
  }

  //ADMIN
  addAdmin() {
    if (!this.newAdmin.email || !this.newAdmin.password) return;
    this.adminService.createAdmin(this.newAdmin).subscribe({
      next: () => { this.loadAdmins(); this.newAdmin = { email: '', password: '' }; this.notify('Admin créé avec succès !', 'success'); },
      error: () => this.notify('Erreur lors de la création.', 'error')
    });
  }

  startEditAdmin(admin: any) { this.editingAdmin = { ...admin }; }
  saveEditAdmin() {
    this.adminService.updateAdmin(this.editingAdmin.id, this.editingAdmin).subscribe({
      next: () => { this.loadAdmins(); this.editingAdmin = null; this.notify('Admin modifié !', 'success'); },
      error: () => this.notify('Erreur de modification.', 'error')
    });
  }

  //CLIENT
  startEditClient(client: any) { this.editingClient = { ...client }; }
  saveEditClient() {
    this.adminService.updateClient(this.editingClient.id, this.editingClient).subscribe({
      next: () => { this.loadClients(); this.editingClient = null; this.notify('Client modifié !', 'success'); },
      error: () => this.notify('Erreur de modification.', 'error')
    });
  }

  notify(message: string, type: string) {
    this.notification = { message, type };
    this.cdr.detectChanges();
    setTimeout(() => { this.notification = { message: '', type: '' }; this.cdr.detectChanges(); }, 3000);
  }

  deconnexion() { this.router.navigate(['/admin']); }
}
