import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { WorkshopService } from '../../services/workshop';
import { addIcons } from 'ionicons';
import { camera, closeOutline, closeCircle, arrowForwardCircle, refreshOutline } from 'ionicons/icons';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.page.html',
  styleUrls: ['./detail.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class DetailPage {
  private route = inject(ActivatedRoute);
  public workshopService = inject(WorkshopService);

  id = Number(this.route.snapshot.paramMap.get('id'));
  veicolo = computed(() => this.workshopService.pratiche().find(p => p.id === this.id));
  stati: any[] = ['Accettazione', 'Smontaggio', 'Preventivazione', 'Attesa Perito', 'Riparazione', 'Verniciatura', 'Lavaggio', 'Consegna'];

  constructor() {
    // Registriamo closeOutline per la X sulle foto
    addIcons({ camera, closeOutline, closeCircle, arrowForwardCircle, refreshOutline });
  }

  uploadFoto(ev: any, fase: any) {
    const file = ev.target.files[0];
    if (file) {
      const r = new FileReader();
      r.onload = (e: any) => {
        this.workshopService.addFoto(this.id, { 
          url: e.target.result, 
          fase: fase, 
          timestamp: Date.now().toString() 
        });
      };
      r.readAsDataURL(file);
    }
  }

  rimuoviFoto(ts: string) { this.workshopService.removeFoto(this.id, ts); }
  
  aggiungiVoce(d: any, c: any) {
    if(d && c) {
      this.workshopService.addVocePreventivo(this.id, { 
        descrizione: String(d), 
        costo: parseFloat(String(c)) 
      });
    }
  }

  rimuoviVoce(i: number) { this.workshopService.removeVocePreventivo(this.id, i); }

  calcolaTotale() {
    const voci = this.veicolo()?.vociPreventivo || [];
    const totaleSenzaIva = voci.reduce((acc, curr) => acc + curr.costo, 0);
    return totaleSenzaIva * 1.22;
  }

  getProssimoStato() {
    const attuale = this.veicolo()?.stato;
    const idx = this.stati.indexOf(attuale);
    return idx < this.stati.length - 1 ? this.stati[idx + 1] : 'Finito';
  }

  avanzaStato() {
    const p = this.getProssimoStato();
    if(p !== 'Finito') this.workshopService.updateStato(this.id, p);
  }

  statoPrecedente() {
    const s = this.veicolo()?.stato;
    const idx = this.stati.indexOf(s);
    if (idx > 0) this.workshopService.updateStato(this.id, this.stati[idx - 1]);
  }
}
