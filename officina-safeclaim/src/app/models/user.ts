export interface User {
  username: string;
  password: string;
  nome: string;
  ruolo: string;
}

export const OPERATORI: User[] = [
  { username: 'mario', password: '123', nome: 'Mario Rossi', ruolo: 'Meccanico' },
  { username: 'luca', password: '456', nome: 'Luca Verdone', ruolo: 'Carrozziere' },
  { username: 'admin', password: '999', nome: 'Responsabile', ruolo: 'Capo Officina' }
];
