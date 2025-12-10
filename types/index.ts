export interface User {
  id: string;
  email: string;
  nome: string;
  cognome: string;
  nomeAttivita: string;
  avatar?: string;
}

export type LeadStatus = 'nuovo' | 'contattato' | 'qualificato' | 'convertito' | 'perso';

export interface Lead {
  id: string;
  nome: string;
  cognome: string;
  email: string;
  telefono: string;
  azienda?: string;
  stato: LeadStatus;
  valore?: number;
  note?: string;
  origine?: string;
  dataCreazione: string;
  ultimoContatto?: string;
}

export type AppointmentStatus = 'schedulato' | 'completato' | 'cancellato' | 'noshow';

export interface Appuntamento {
  id: string;
  leadId: string;
  leadNome: string;
  titolo: string;
  dataOra: string;
  durata: number; // minuti
  tipo: 'visita' | 'chiamata' | 'videochiamata' | 'altro';
  stato: AppointmentStatus;
  note?: string;
}

export interface KPI {
  label: string;
  valore: number | string;
  variazione?: number;
  icona: string; // Lucide icon name
}

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}