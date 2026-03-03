export interface Pratica {
  id: string;
  numero: string;
  targa: string;
  stato: 'non_assegnata' | 'in_attesa' | 'in_lavorazione' | 'in_attesa_riconsegna' | 'completata';
  veicolo: {
    marca: string;
    modello: string;
    targa: string;
  };
  automobilista: {
    nome: string;
    cognome: string;
    telefono: string;
    email: string;
  };
  dataApertura: string;
  preventivo: {
    id: string;
    importoTotale: number;
  };
  assegnata: boolean;
  descrizione?: string;
  perito?: string;
  compagnia?: string;
  foto: Array<{url: string, fase: string, timestamp: string}>;
  vociPreventivo: Array<{descrizione: string, costo: number}>;
}
