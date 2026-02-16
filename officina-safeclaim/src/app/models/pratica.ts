export interface Foto {
  url: string;
  fase: 'Ingresso' | 'Lavorazione' | 'Uscita';
  timestamp: string;
}

export interface VocePreventivo {
  descrizione: string;
  costo: number;
}

export interface Pratica {
  id: number;
  targa: string;
  modello: string;
  cliente: string;
  stato: 'Accettazione' | 'Smontaggio' | 'Preventivazione' | 'Attesa Perito' | 'Riparazione' | 'Verniciatura' | 'Lavaggio' | 'Consegna' | 'Annullata';
  foto: Foto[];
  vociPreventivo: VocePreventivo[];
  descrizioneDanno: string;
}
