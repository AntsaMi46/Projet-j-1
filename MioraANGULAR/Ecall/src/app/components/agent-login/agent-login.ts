import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AgentService } from '../../services/agent-service';

@Component({
  selector: 'app-agent-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './agent-login.html',
  styleUrl: './agent-login.css'
})
export class AgentLogin {
  private agentService = inject(AgentService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  credentials = { email: '', password: '' };
  errorMessage = '';
  loading = false;

  handleLogin() {
    this.errorMessage = '';
    this.loading = true;
    this.agentService.login(this.credentials).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/agent-dashboard']);
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Email ou mot de passe incorrect.';
        this.cdr.detectChanges();
      }
    });
  }
}
