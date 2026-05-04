import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ClientService } from '../../services/client-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="dashboard-wrapper">
      <nav class="glass-nav shadow-sm">
        <h1 class="logo-text">E-Call</h1>
        <button (click)="deconnexion()" class="btn-logout">Déconnexion</button>
      </nav>

      <main class="content-container">
        <div class="welcome-section text-center mb-5">
          <h2 class="welcome-title">Content de vous revoir !</h2>
          <p class="text-muted">Gérez vos appels et vos services depuis votre espace client.</p>
        </div>

        <div class="row justify-content-center">
          <div class="col-md-6 col-lg-5">
            <div class="action-card shadow-lg">
              <div class="icon-circle mb-4">
                <i class="bi bi-telephone-outbound"></i>
              </div>
              <h3>Service d'appel</h3>
              <p class="text-secondary mb-4">
                Besoin d'assistance ? Lancez un appel pour être mis en relation avec l'un de nos conseillers.
              </p>

              <button (click)="lancerAppel()" class="btn-call">
                Lancer un appel
              </button>

              <button class="btn-mes-appels" (click)="voirAppels()">
                📋 Mes appels
              </button>

              <!-- Simulation appel audio -->
              <div class="appel-overlay" *ngIf="appelEnCours">
                <div class="appel-card">
                  <div class="appel-icon">📞</div>
                  <h3>Appel en cours...</h3>
                  <div class="timer">{{ tempsFormate }}</div>
                  <div class="sound-wave">
                    <span></span><span></span><span></span>
                    <span></span><span></span>
                  </div>
                  <button class="btn-raccrocher" (click)="raccrocher()">
                    📵 Raccrocher
                  </button>
                </div>
              </div>

              <!-- Formulaire de contact -->
              <div class="contact-section">
                <h3>Envoyer un message au support</h3>
                <div *ngIf="contactSuccess" class="alert-success">Message envoyé avec succès !</div>
                <div *ngIf="contactError" class="alert-error">Erreur lors de l'envoi.</div>
                <div class="form-group">
                  <input type="text" [(ngModel)]="contactMessage"
                        placeholder="Votre message..." name="msg" />
                </div>
                <button class="btn-contact" (click)="sendContact()">Envoyer un message</button>
              </div>

              <p *ngIf="appelStatus" class="status-msg mt-3">{{ appelStatus }}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .appel-overlay {
      position: fixed; inset: 0; background: rgba(0,0,0,0.8);
      display: flex; align-items: center; justify-content: center;
      z-index: 9999; backdrop-filter: blur(8px);
    }
    .appel-card {
      background: #0f172a; border: 1px solid rgba(56,189,248,0.3);
      border-radius: 24px; padding: 3rem; text-align: center;
      width: 320px; box-shadow: 0 0 60px rgba(56,189,248,0.2);
    }
    .appel-icon { font-size: 3rem; animation: ring 1s infinite; margin-bottom: 1rem; }
    @keyframes ring { 0%, 100% { transform: rotate(-15deg); } 50% { transform: rotate(15deg); } }
    .appel-card h3 { color: white; font-size: 1.2rem; margin-bottom: 0.5rem; }
    .timer { font-size: 2.5rem; font-weight: 800; color: #38bdf8; margin: 1rem 0; font-family: monospace; }
    .sound-wave { display: flex; justify-content: center; align-items: center; gap: 4px; height: 40px; margin-bottom: 1.5rem; }
    .sound-wave span { width: 4px; background: #38bdf8; border-radius: 4px; animation: wave 1s ease-in-out infinite; }
    .sound-wave span:nth-child(1) { height: 10px; animation-delay: 0s; }
    .sound-wave span:nth-child(2) { height: 25px; animation-delay: 0.1s; }
    .sound-wave span:nth-child(3) { height: 35px; animation-delay: 0.2s; }
    .sound-wave span:nth-child(4) { height: 25px; animation-delay: 0.3s; }
    .sound-wave span:nth-child(5) { height: 10px; animation-delay: 0.4s; }
    @keyframes wave { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(1.8); } }
    .btn-raccrocher {
      width: 100%; padding: 1rem;
      background: linear-gradient(135deg, #ef4444, #dc2626);
      border: none; border-radius: 12px; color: white;
      font-weight: 700; font-size: 1rem; cursor: pointer; transition: 0.2s;
    }
    .btn-raccrocher:hover { transform: translateY(-2px); }
    :host { --primary: #38bdf8; --glass-bg: rgba(255,255,255,0.03); --glass-stroke: rgba(255,255,255,0.08); }
    .dashboard-wrapper { min-height: 100vh; background: radial-gradient(circle at 0% 0%, #1e293b 0%, #0f172a 100%); color: #f8fafc; font-family: 'Inter', sans-serif; padding-bottom: 4rem; }
    .glass-nav { background: rgba(15,23,42,0.4); backdrop-filter: blur(20px); padding: 1.2rem 8%; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--glass-stroke); position: sticky; top: 0; z-index: 100; }
    .logo-text { font-weight: 800; font-size: 1.4rem; background: linear-gradient(135deg, #fff 0%, var(--primary) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .content-container { padding: 5rem 10%; max-width: 1000px; margin: 0 auto; }
    .welcome-title { font-size: 3rem; font-weight: 800; letter-spacing: -0.04em; margin-bottom: 1rem; }
    .action-card { background: var(--glass-bg); backdrop-filter: blur(15px); border: 1px solid var(--glass-stroke); border-radius: 40px; padding: 5rem 2rem; text-align: center; transition: all 0.5s ease; position: relative; overflow: hidden; }
    .action-card:hover { background: rgba(255,255,255,0.06); transform: translateY(-5px); }
    .icon-circle { width: 100px; height: 100px; background: rgba(56,189,248,0.05); color: var(--primary); border-radius: 30px; display: flex; align-items: center; justify-content: center; font-size: 3rem; margin: 0 auto 2.5rem; border: 1px solid rgba(56,189,248,0.2); }
    .btn-call { background: #fff; color: #0f172a; border: none; padding: 1.2rem 3.5rem; border-radius: 20px; font-weight: 800; font-size: 1.1rem; cursor: pointer; transition: all 0.3s ease; }
    .btn-call:hover { transform: scale(1.05); box-shadow: 0 20px 40px rgba(56,189,248,0.3); }
    .btn-mes-appels { width: 100%; padding: 0.8rem; margin-top: 0.75rem; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; color: #94a3b8; font-weight: 600; cursor: pointer; transition: 0.2s; }
    .btn-mes-appels:hover { background: rgba(255,255,255,0.1); color: white; }
    .contact-section { margin-top: 3rem; padding: 2.5rem; background: rgba(255,255,255,0.02); border: 1px solid var(--glass-stroke); border-radius: 30px; }
    .contact-section h3 { font-size: 0.75rem; color: #94a3b8; letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 2rem; text-align: center; }
    .form-group input { width: 100%; padding: 1.1rem 1.4rem; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-stroke); border-radius: 16px; color: white; margin-bottom: 1rem; transition: 0.3s; box-sizing: border-box; }
    .form-group input:focus { outline: none; border-color: var(--primary); }
    .btn-contact { width: 100%; padding: 1.1rem; background: transparent; border: 1px solid var(--primary); color: var(--primary); border-radius: 16px; font-weight: 700; cursor: pointer; transition: 0.3s; }
    .btn-contact:hover { background: var(--primary); color: #0f172a; }
    .btn-logout { background: rgba(239,68,68,0.05); border: 1px solid rgba(239,68,68,0.2); color: #f87171; padding: 0.6rem 1.5rem; border-radius: 14px; font-weight: 600; cursor: pointer; }
    .alert-success { background: rgba(34,197,94,0.1); border: 1px solid #22c55e; color: #86efac; padding: 0.6rem; border-radius: 8px; margin-bottom: 0.75rem; font-size: 0.875rem; }
    .alert-error { background: rgba(239,68,68,0.1); border: 1px solid #ef4444; color: #f87171; padding: 0.6rem; border-radius: 8px; margin-bottom: 0.75rem; font-size: 0.875rem; }
    .status-msg { color: #38bdf8; font-weight: 600; font-size: 0.9rem; }
  `]
})
export class Dashboard implements OnInit {
  private router = inject(Router);
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private clientService = inject(ClientService);

  appelStatus = '';
  contactMessage = '';
  contactSuccess = false;
  contactError = false;
  user: any = null;
  appelEnCours = false;
  tempsAppel = 0;
  tempsFormate = '00:00';
  private intervalTimer: any = null;

  ngOnInit() {
    const stored = localStorage.getItem('currentUser');
    if (stored) {
      this.user = JSON.parse(stored);
    } else {
      this.user = this.clientService.currentUser;
    }
  }

  lancerAppel() {
    const user = this.clientService.currentUser ||
                 JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (!user?.id) { this.appelStatus = "Erreur : utilisateur non connecté."; return; }
    this.http.post('http://localhost:8080/api/calls', {
  callerName: user.name,
  client: { id: user.id },
  callTime: new Date(),
  status: 'EN_COURS'
})
      .subscribe({
        next: () => {
          this.appelEnCours = true;
          this.tempsAppel = 0;
          this.intervalTimer = setInterval(() => {
            this.tempsAppel++;
            const min = Math.floor(this.tempsAppel / 60).toString().padStart(2, '0');
            const sec = (this.tempsAppel % 60).toString().padStart(2, '0');
            this.tempsFormate = `${min}:${sec}`;
            this.cdr.detectChanges();
          }, 1000);
          this.cdr.detectChanges();
        },
        error: () => { this.appelStatus = "Erreur lors du lancement."; }
      });
  }

  raccrocher() {
    this.appelEnCours = false;
    clearInterval(this.intervalTimer);
    this.tempsAppel = 0;
    this.tempsFormate = '00:00';
    this.appelStatus = "Appel terminé.";
    this.cdr.detectChanges();
  }

  voirAppels() {
    this.router.navigate(['/liste-appel-client']);
  }

  deconnexion() {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/']);
  }

  sendContact() {
    if (!this.contactMessage.trim()) return;
    const user = this.clientService.currentUser ||
                 JSON.parse(localStorage.getItem('currentUser') || '{}');
    const clientName = user?.name || 'Client inconnu';
    const clientEmail = user?.email || 'Email inconnu';
    this.http.post('http://localhost:8080/api/email/contact', {
      clientName: clientName,
      clientEmail: clientEmail,
      message: this.contactMessage
    }).subscribe({
      next: () => {
        this.contactSuccess = true;
        this.contactError = false;
        this.contactMessage = '';
        this.cdr.detectChanges();
        setTimeout(() => { this.contactSuccess = false; this.cdr.detectChanges(); }, 3000);
      },
      error: () => { this.contactError = true; this.cdr.detectChanges(); }
    });
  }
}
