import { Component, signal, inject, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController, NavController } from '@ionic/angular';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { WorkshopService } from '../../services/workshop';
import { Pratica } from '../../models/pratica';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline, notificationsOutline, logOutOutline, checkmarkCircle,
  chatboxEllipsesOutline, mail, carOutline, calendarOutline, personOutline,
  callOutline, mailOutline, documentTextOutline, downloadOutline, timeOutline,
  checkmarkOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule]
})
export class DetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  private ws = inject(WorkshopService);
  private toast = inject(ToastController);
  private nav = inject(NavController);

  veicolo = signal<Pratica | undefined>(undefined);
  showComm = signal(false);

  constructor() {
    // Registrazione esplicita delle icone
    addIcons({
      arrowBackOutline, notificationsOutline, logOutOutline, checkmarkCircle,
      chatboxEllipsesOutline, mail, carOutline, calendarOutline, personOutline,
      callOutline, mailOutline, documentTextOutline, downloadOutline, timeOutline,
      checkmarkOutline
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const p = this.ws.pratiche().find(pr => pr.id === id);
      this.veicolo.set(p);
    }
  }

  nextStato = computed(() => {
    const s = this.veicolo()?.stato;
    if (s === 'non_assegnata') return 'in_attesa';
    if (s === 'in_attesa') return 'in_lavorazione';
    if (s === 'in_lavorazione') return 'in_attesa_riconsegna';
    if (s === 'in_attesa_riconsegna') return 'completata';
    return null;
  });

  getStatoLabel(s: string | undefined | null) {
    if (!s) return '';
    const labels: any = { 'non_assegnata': 'Nuova', 'in_attesa': 'In Attesa', 'in_lavorazione': 'In Lavorazione', 'in_attesa_riconsegna': 'Pronta', 'completata': 'Completata' };
    return labels[s] || s;
  }

  getBadgeColor(s: string | undefined | null) {
    if (s === 'in_lavorazione') return 'primary';
    if (s === 'in_attesa_riconsegna') return 'success';
    if (s === 'in_attesa') return 'warning';
    return 'medium';
  }

  async cambiaStato(nuovo: any) {
    const id = this.veicolo()?.id;
    if (id && nuovo) {
      this.ws.updateStato(id, nuovo);
      this.veicolo.set({ ...this.veicolo()!, stato: nuovo });
      (await this.toast.create({ message: 'Stato aggiornato', duration: 2000, color: 'success' })).present();
    }
  }

  async inviaMsg(msg: any) {
    if (!msg.value.trim()) return;
    (await this.toast.create({ message: 'Email inviata al cliente', duration: 2000, color: 'success' })).present();
    msg.value = '';
    this.showComm.set(false);
  }

  goBack() {
    this.nav.navigateBack('/dashboard');
  }

  logout() {
    this.nav.navigateRoot('/login');
  }
}
