import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-wrapper">
      <!-- Barre de navigation discrète -->
      <nav class="glass-nav shadow-sm">
        <h1 class="logo-text">E-Call</h1>
        <button (click)="deconnexion()" class="btn-logout">Déconnexion</button>
      </nav>

      <main class="content-container animate__animated animate__fadeIn">
        <div class="welcome-section text-center mb-5">
          <h2 class="welcome-title">Content de vous revoir !</h2>
          <p class="text-muted">Gérez vos appels et vos services depuis votre espace client.</p>
        </div>

        <div class="row justify-content-center">
          <!-- Carte d'action principale -->
          <div class="col-md-6 col-lg-5">
            <div class="action-card shadow-lg">
              <div class="icon-circle mb-4">
                <i class="bi bi-telephone-outbound"></i>
              </div>
              <h3>Service d'appel</h3>
              <p class="text-secondary mb-4">
                Besoin d'assistance ? Lancez un appel pour être mis en relation avec l'un de nos conseillers.
              </p>

              <!-- Bouton Lancer un appel (Point k du sujet) -->
              <button (click)="lancerAppel()" class="btn-call">
                <span class="pulse-ring"></span>
                Lancer un appel
              </button>

              <p *ngIf="appelStatus" class="status-msg mt-3">{{ appelStatus }}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .dashboard-wrapper {
      min-height: 100vh;
      background: #0f172a;
      color: white;
    }

    /* Barre de navigation */
    .glass-nav {
      background: rgba(255, 255, 255, 0.02);
      backdrop-filter: blur(10px);
      padding: 1rem 5%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .logo-text {
      font-weight: 800;
      font-size: 1.5rem;
      margin: 0;
      background: linear-gradient(to right, #38bdf8, #818cf8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    /* Contenu */
    .content-container { padding: 4rem 10%; }
    .welcome-title { font-weight: 700; font-size: 2.2rem; margin-bottom: 0.5rem; }

    /* Carte Action */
    .action-card {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 24px;
      padding: 3rem;
      text-align: center;
      transition: 0.3s;
    }
    .action-card:hover { transform: translateY(-5px); border-color: #38bdf8; }

    .icon-circle {
      width: 80px;
      height: 80px;
      background: rgba(56, 189, 248, 0.1);
      color: #38bdf8;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      margin: 0 auto;
    }

    /* Bouton Appel avec animation Pulse */
    .btn-call {
      position: relative;
      background: linear-gradient(135deg, #38bdf8 0%, #818cf8 100%);
      border: none;
      color: #0f172a;
      padding: 1rem 2.5rem;
      border-radius: 15px;
      font-weight: 700;
      font-size: 1.1rem;
      cursor: pointer;
      overflow: hidden;
      transition: 0.3s;
    }

    .btn-call:hover { transform: scale(1.05); box-shadow: 0 0 20px rgba(56, 189, 248, 0.4); }

    .pulse-ring {
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      width: 100%; height: 100%;
      border-radius: 15px;
      border: 2px solid #38bdf8;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0% { width: 100%; height: 100%; opacity: 0.5; }
      100% { width: 150%; height: 250%; opacity: 0; }
    }

    .status-msg { color: #38bdf8; font-weight: 600; font-size: 0.9rem; }

    .btn-logout {
      background: transparent;
      border: 1px solid #ef4444;
      color: #f87171;
      padding: 0.5rem 1.2rem;
      border-radius: 10px;
      cursor: pointer;
      transition: 0.3s;
    }
    .btn-logout:hover { background: rgba(239, 68, 68, 0.1); }
  `]
})
export class Dashboard {
  private router = inject(Router);
  appelStatus = "";

  lancerAppel() {
    // Cette fonction est prête pour l'étape suivante (Point k)
    this.appelStatus = "Connexion au service d'appel en cours...";
    console.log("Appel lancé (en attente d'implémentation API)");
  }

  deconnexion() {
    this.router.navigate(['/']);
  }
}
