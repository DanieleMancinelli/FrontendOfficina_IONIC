import { Injectable, signal } from '@angular/core';
import { Pratica } from '../models/pratica';

@Injectable({ providedIn: 'root' })
export class WorkshopService {
  pratiche = signal<Pratica[]>([
    {
      id: '1', numero: 'PR-2026-001', targa: 'AA123BB', stato: 'in_lavorazione',
      veicolo: { marca: 'Fiat', modello: '500X', targa: 'AA123BB' },
      automobilista: { nome: 'Mario', cognome: 'Rossi', telefono: '+39 333 1234567', email: 'mario.rossi@email.it' },
      dataApertura: '2026-02-10T10:00:00Z', preventivo: { id: 'PRE-001', importoTotale: 1250.50 },
      assegnata: true, descrizione: 'Riparazione paraurti anteriore e fari', perito: 'Ing. Bianchi', compagnia: 'Generali',
      foto: [], vociPreventivo: [{descrizione: 'Paraurti', costo: 800}, {descrizione: 'Manodopera', costo: 450.50}]
    },
    {
      id: '2', numero: 'PR-2026-002', targa: 'CC456DD', stato: 'non_assegnata',
      veicolo: { marca: 'Volkswagen', modello: 'Golf', targa: 'CC456DD' },
      automobilista: { nome: 'Luigi', cognome: 'Verdi', telefono: '+39 347 7654321', email: 'l.verdi@gmail.com' },
      dataApertura: '2026-02-11T09:30:00Z', preventivo: { id: 'PRE-002', importoTotale: 2100.00 },
      assegnata: false, descrizione: 'Danni da grandine su tutta la carrozzeria', perito: 'Dott. Neri', compagnia: 'UnipolSai',
      foto: [], vociPreventivo: []
    }
  ]);

  acceptPratica(id: string) {
    this.pratiche.update(l => l.map(p => p.id === id ? { ...p, assegnata: true, stato: 'in_attesa' } : p));
  }
  refusePratica(id: string) {
    this.pratiche.update(l => l.filter(p => p.id !== id));
  }
  updateStato(id: string, s: Pratica['stato']) {
    this.pratiche.update(l => l.map(p => p.id === id ? { ...p, stato: s } : p));
  }
}
