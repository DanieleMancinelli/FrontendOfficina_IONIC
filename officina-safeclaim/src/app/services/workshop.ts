import { Injectable, signal } from '@angular/core';
import { Pratica, Foto, VocePreventivo } from '../models/pratica';

@Injectable({
  providedIn: 'root'
})
export class WorkshopService {
  pratiche = signal<Pratica[]>([]);

  constructor() {
    this.loadPratiche();
  }

  private loadPratiche() {
    const mock: Pratica[] = [
      { 
        id: 1, targa: 'AB123CD', modello: 'Fiat Panda', cliente: 'Mario Rossi',
        stato: 'Accettazione', vociPreventivo: [], descrizioneDanno: 'Urto frontale', foto: [] 
      },
      { 
        id: 2, targa: 'XY789ZZ', modello: 'Audi A3', cliente: 'Giulia Bianchi',
        stato: 'Preventivazione', vociPreventivo: [{descrizione: 'Paraurti nuovo', costo: 300}], descrizioneDanno: 'Danno fiancata', foto: [] 
      },
      { 
        id: 3, targa: 'EF456GH', modello: 'Jeep Renegade', cliente: 'Luca Verdone',
        stato: 'Riparazione', vociPreventivo: [{descrizione: 'Sostituzione Faro', costo: 150}], descrizioneDanno: 'Faro rotto', foto: [] 
      },
      { 
        id: 4, targa: 'IL789MN', modello: 'Fiat 500L', cliente: 'Anna Neri',
        stato: 'Consegna', vociPreventivo: [{descrizione: 'Lucidatura', costo: 80}], descrizioneDanno: 'Graffi diffusi', foto: [] 
      },
      { 
        id: 5, targa: 'OP123QR', modello: 'BMW Serie 1', cliente: 'Marco Viola',
        stato: 'Smontaggio', vociPreventivo: [], descrizioneDanno: 'Controllo telaio', foto: [] 
      }
    ];
    this.pratiche.set(mock);
  }

  updateStato(id: number, nuovoStato: Pratica['stato']) {
    this.pratiche.update(lista => lista.map(p => p.id === id ? { ...p, stato: nuovoStato } : p));
  }

  addFoto(id: number, foto: Foto) {
    this.pratiche.update(lista => lista.map(p => p.id === id ? { ...p, foto: [...p.foto, foto] } : p));
  }

  removeFoto(id: number, ts: string) {
    this.pratiche.update(lista => lista.map(p => p.id === id ? { ...p, foto: p.foto.filter(f => f.timestamp !== ts) } : p));
  }

  addVocePreventivo(id: number, voce: VocePreventivo) {
    this.pratiche.update(lista => lista.map(p => p.id === id ? { ...p, vociPreventivo: [...p.vociPreventivo, voce] } : p));
  }

  removeVocePreventivo(id: number, index: number) {
    this.pratiche.update(lista => lista.map(p => p.id === id ? { ...p, vociPreventivo: p.vociPreventivo.filter((_, i) => i !== index) } : p));
  }
}
