import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-liste-appel-admin',
  standalone: true,
  imports: [CommonModule, DatePipe],   // ← nécessaire pour *ngFor et |date
  templateUrl: './liste-appel-admin.html',
  styleUrls: ['./liste-appel-admin.css']
})
export class ListeAppelAdminComponent implements OnInit {
  appels: any[] = [];
  enCours = 0;
  termines = 0;

  // Injection du ChangeDetectorRef
  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.http.get<any[]>('http://localhost:8080/api/calls').subscribe({
      next: (data) => {
        this.appels = data;
        this.enCours = data.filter(a => a.status === 'EN_COURS').length;
        this.termines = data.filter(a => a.status === 'TERMINE').length;

        // Force la détection des changements
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Erreur récupération appels admin', err)
    });
  }
}
