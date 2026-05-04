import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClientService } from '../../services/client-service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-container">
      <div class="glass-card shadow-lg animate__animated animate__fadeIn">
        <div class="text-center mb-4">
          <h1 class="logo-text">E-Call</h1>
          <p class="subtitle">{{ isLogin ? 'Connexion à votre espace' : 'Inscription nouveau client' }}</p>
        </div>

        <div *ngIf="errorMessage" class="alert-box error-bg">
          {{ errorMessage }}
        </div>

        <div *ngIf="successMessage" class="alert-box success-bg animate__animated animate__fadeIn">
          {{ successMessage }}
        </div>

        <form autocomplete="off" (ngSubmit)="handleSubmit()">
          <div class="form-group" *ngIf="!isLogin">
            <label>Nom complet</label>
            <input type="text" name="name" autocomplete="off"
                   [(ngModel)]="userData.name" placeholder="Faly" required>
          </div>

          <div class="form-group">
            <label>Email</label>
            <input type="email" name="email" autocomplete="off"
                   [(ngModel)]="userData.email" placeholder="client@exemple.mg" required>
          </div>

          <div class="form-group">
            <label>Mot de passe</label>
            <input type="password" name="password" autocomplete="new-password"
                   [(ngModel)]="userData.password" placeholder="••••••••" required>
          </div>

          <button type="submit" class="btn-primary mt-3">
            {{ isLogin ? 'Se connecter' : 'Créer mon compte' }}
          </button>
        </form>

        <div class="footer-links">
          <button type="button" (click)="toggleMode()" class="btn-link">
            {{ isLogin ? "Pas encore de compte ? S'inscrire" : "Déjà inscrit ? Se connecter" }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    }
    .glass-card {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      padding: 3rem;
      border-radius: 24px;
      width: 100%;
      max-width: 450px;
      color: white;
    }
    .logo-text { font-weight: 800; font-size: 2.5rem; background: linear-gradient(to right, #38bdf8, #818cf8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .subtitle { color: #94a3b8; font-size: 0.9rem; }
    .form-group { margin-bottom: 1.2rem; }
    label { display: block; margin-bottom: 0.5rem; font-size: 0.85rem; font-weight: 600; color: #cbd5e1; }
    input { width: 100%; padding: 0.8rem; border-radius: 12px; border: 1px solid #334155; background: #0f172a; color: white; transition: 0.3s; box-sizing: border-box; }
    input:focus { border-color: #38bdf8; outline: none; box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.1); }
    .btn-primary { width: 100%; padding: 1rem; border-radius: 12px; background: #38bdf8; border: none; color: #0f172a; font-weight: 700; cursor: pointer; transition: 0.3s; }
    .btn-primary:hover { background: #7dd3fc; transform: translateY(-2px); }
    .alert-box {
      padding: 0.8rem;
      border-radius: 12px;
      margin-bottom: 1.5rem;
      font-size: 0.85rem;
      text-align: center;
      border: 1px solid transparent;
    }
    .error-bg { background: rgba(239, 68, 68, 0.1); border-color: #ef4444; color: #f87171; }
    .success-bg { background: rgba(34, 197, 94, 0.1); border-color: #22c55e; color: #86efac; }
    .btn-link { background: none; border: none; color: #38bdf8; font-size: 0.85rem; cursor: pointer; margin-top: 1rem; width: 100%; }
    
  `]
})
export class Home {
  private clientService = inject(ClientService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  isLogin = true;
  userData = { name: '', email: '', password: '' };
  errorMessage = '';
  successMessage = '';

  toggleMode() {
  this.isLogin = !this.isLogin;
  this.errorMessage = '';
  this.successMessage = '';
  this.userData = { name: '', email: '', password: '' };
  this.cdr.detectChanges();
}

  handleSubmit() {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.isLogin) {
      const credentials = { email: this.userData.email, password: this.userData.password };
      this.clientService.login(credentials).subscribe({
        next: () => {
          this.router.navigate(['/dashboard']);
        },
        error: () => {
          this.errorMessage = 'Email ou mot de passe incorrect.';
          this.cdr.detectChanges();
        }
      });
    } else {
      const payload = {
        name: this.userData.name,
        email: this.userData.email,
        password: this.userData.password
      };
      this.clientService.sinscrire(payload).subscribe({
        next: () => {
          this.errorMessage='';
          this.successMessage = 'Compte créé ! Vous pouvez vous connecter.';
          this.cdr.detectChanges();
          setTimeout(() => {
            this.isLogin = true;
            this.successMessage = '';
            this.userData = { name: '', email: '', password: '' };
          }, 2500);
        },
        error: () => {
          this.errorMessage = "Impossible de s'inscrire. L'email est peut-être déjà pris.";
          this.cdr.detectChanges();
        }
      });
    }
  }
}
