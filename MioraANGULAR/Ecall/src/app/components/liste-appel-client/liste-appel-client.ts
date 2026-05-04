import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ClientService } from '../../services/client-service';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-liste-appel-client',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './liste-appel-client.html',
  styleUrls: ['./liste-appel-client.css']
})
export class ListeAppelClientComponent implements OnInit {
  appels: any[] = [];

  constructor(private clientService: ClientService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    const user = this.clientService.currentUser || JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (user?.id) {
      this.clientService.getCallsByClient(user.id).subscribe({
        next: (data) => { this.appels = data; this.cdr.detectChanges(); },
        error: (err) => console.error('Erreur récupération appels client', err)
      });
    }
  }
}
