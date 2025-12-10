import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Lead, Appuntamento } from "../types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
  }).format(value);
};

export const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('it-IT', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

export const formatDateTime = (dateString: string) => {
  return new Date(dateString).toLocaleString('it-IT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// MOCK DATA

export const MOCK_LEADS: Lead[] = [
  { id: '1', nome: 'Mario', cognome: 'Rossi', email: 'mario.rossi@example.com', telefono: '+39 333 1234567', stato: 'nuovo', valore: 1500, dataCreazione: '2023-10-25T10:00:00Z' },
  { id: '2', nome: 'Giulia', cognome: 'Bianchi', email: 'giulia.b@example.com', telefono: '+39 333 7654321', stato: 'contattato', valore: 3200, dataCreazione: '2023-10-24T14:30:00Z', ultimoContatto: '2023-10-25T09:00:00Z' },
  { id: '3', nome: 'Luca', cognome: 'Verdi', email: 'luca.verdi@azienda.it', telefono: '+39 320 9876543', azienda: 'Verdi SRL', stato: 'qualificato', valore: 5000, dataCreazione: '2023-10-20T11:15:00Z', ultimoContatto: '2023-10-22T16:00:00Z' },
  { id: '4', nome: 'Sofia', cognome: 'Neri', email: 'sofia.n@example.com', telefono: '+39 347 1122334', stato: 'convertito', valore: 800, dataCreazione: '2023-10-15T09:00:00Z', ultimoContatto: '2023-10-18T10:00:00Z' },
  { id: '5', nome: 'Alessandro', cognome: 'Gialli', email: 'alex.g@example.com', telefono: '+39 339 5544332', stato: 'perso', valore: 0, dataCreazione: '2023-10-10T15:45:00Z', note: 'Prezzo troppo alto' },
  { id: '6', nome: 'Francesca', cognome: 'Romano', email: 'fra.romano@example.com', telefono: '+39 331 9988776', stato: 'nuovo', valore: 2100, dataCreazione: '2023-10-26T08:30:00Z' },
  { id: '7', nome: 'Marco', cognome: 'Esposito', email: 'm.esposito@studio.it', telefono: '+39 338 7766554', stato: 'qualificato', valore: 4500, dataCreazione: '2023-10-21T12:00:00Z' },
];

export const MOCK_APPOINTMENTS: Appuntamento[] = [
  { id: '1', leadId: '2', leadNome: 'Giulia Bianchi', titolo: 'Prima Visita', dataOra: new Date().toISOString(), durata: 60, tipo: 'visita', stato: 'schedulato' },
  { id: '2', leadId: '3', leadNome: 'Luca Verdi', titolo: 'Call conoscitiva', dataOra: new Date(Date.now() + 86400000).toISOString(), durata: 30, tipo: 'videochiamata', stato: 'schedulato' },
  { id: '3', leadId: '5', leadNome: 'Alessandro Gialli', titolo: 'Follow-up', dataOra: new Date(Date.now() - 86400000).toISOString(), durata: 15, tipo: 'chiamata', stato: 'noshow' },
  { id: '4', leadId: '4', leadNome: 'Sofia Neri', titolo: 'Firma Contratto', dataOra: new Date(Date.now() - 172800000).toISOString(), durata: 45, tipo: 'visita', stato: 'completato' },
  { id: '5', leadId: '1', leadNome: 'Mario Rossi', titolo: 'Consulenza Preliminare', dataOra: new Date(Date.now() - 259200000).toISOString(), durata: 30, tipo: 'chiamata', stato: 'noshow' },
];
