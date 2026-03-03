import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController, ToastController } from '@ionic/angular';
import { WorkshopService } from '../../services/workshop';
import { RouterModule } from '@angular/router';
import { addIcons } from 'ionicons';
import { 
  notificationsOutline, logOutOutline, search, checkmark, 
  close, carOutline, personOutline, calendarOutline, notifications, logOut
} from 'ionicons/icons';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule]
})
export class DashboardPage {
  ws = inject(WorkshopService);
  nav = inject(NavController);
  toast = inject(ToastController);

  searchTerm = signal('');
  filtroStato = signal('tutti');
  filtroAssegnazione = signal<'assegnate' | 'non_assegnate'>('assegnate');

  constructor() {
    // Registrazione esplicita delle icone
    addIcons({ 
      notificationsOutline, logOutOutline, search, checkmark, 
      close, carOutline, personOutline, calendarOutline, notifications, logOut
    });
  }

  filteredPratiche = computed(() => {
    return this.ws.pratiche().filter(p => {
      const matchSearch = p.numero.toLowerCase().includes(this.searchTerm().toLowerCase()) || 
                          p.veicolo.targa.toLowerCase().includes(this.searchTerm().toLowerCase()) ||
                          p.automobilista.nome.toLowerCase().includes(this.searchTerm().toLowerCase()) ||
                          p.automobilista.cognome.toLowerCase().includes(this.searchTerm().toLowerCase());
      const matchStato = this.filtroStato() === 'tutti' || p.stato === this.filtroStato();
      const matchAssegnazione = this.filtroAssegnazione() === 'assegnate' ? p.assegnata : !p.assegnata;
      return matchSearch && matchStato && matchAssegnazione;
    });
  });

  stats = computed(() => ({
    totale: this.ws.pratiche().filter(p => p.assegnata).length,
    in_attesa: this.ws.pratiche().filter(p => p.stato === 'in_attesa' && p.assegnata).length,
    in_lavorazione: this.ws.pratiche().filter(p => p.stato === 'in_lavorazione' && p.assegnata).length,
    pronte: this.ws.pratiche().filter(p => p.stato === 'in_attesa_riconsegna' && p.assegnata).length,
    nuove: this.ws.pratiche().filter(p => !p.assegnata).length
  }));

  getBadgeColor(s: string) {
    if (s === 'in_lavorazione') return 'primary';
    if (s === 'in_attesa_riconsegna') return 'success';
    if (s === 'in_attesa') return 'warning';
    return 'medium';
  }

  getStatoLabel(s: string) {
    const labels: any = { 'non_assegnata': 'Nuova', 'in_attesa': 'In Attesa', 'in_lavorazione': 'In Lavorazione', 'in_attesa_riconsegna': 'Pronta', 'completata': 'Completata' };
    return labels[s] || s;
  }

  async accetta(id: string, ev: Event) {
    ev.stopPropagation();
    this.ws.acceptPratica(id);
    (await this.toast.create({ message: 'Pratica accettata e assegnata', duration: 2000, color: 'success' })).present();
  }

  async rifiuta(id: string, ev: Event) {
    ev.stopPropagation();
    this.ws.refusePratica(id);
    (await this.toast.create({ message: 'Pratica rifiutata', duration: 2000, color: 'danger' })).present();
  }
}
