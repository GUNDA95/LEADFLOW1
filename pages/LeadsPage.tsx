import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Search, Plus, Filter, MoreHorizontal, Phone, Mail } from 'lucide-react';
import { MOCK_LEADS, formatCurrency, formatDate } from '../lib/utils';
import { LeadStatus } from '../types';

export const LeadsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const statusColors: Record<LeadStatus, "default" | "success" | "warning" | "danger" | "purple"> = {
    nuovo: 'default',
    contattato: 'warning',
    qualificato: 'purple',
    convertito: 'success',
    perso: 'danger'
  };

  const filteredLeads = MOCK_LEADS.filter(lead => 
    lead.nome.toLowerCase().includes(searchTerm.toLowerCase()) || 
    lead.cognome.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Cerca per nome o email..." 
            className="pl-9" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" className="flex-1 sm:flex-none">
            <Filter className="w-4 h-4 mr-2" />
            Filtra
          </Button>
          <Button variant="primary" className="flex-1 sm:flex-none">
            <Plus className="w-4 h-4 mr-2" />
            Nuovo Lead
          </Button>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white rounded-md border border-slate-200 overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
            <tr>
              <th className="px-6 py-3 font-medium">Nome</th>
              <th className="px-6 py-3 font-medium">Contatti</th>
              <th className="px-6 py-3 font-medium">Stato</th>
              <th className="px-6 py-3 font-medium">Valore</th>
              <th className="px-6 py-3 font-medium">Data Creazione</th>
              <th className="px-6 py-3 font-medium text-right">Azioni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredLeads.map((lead) => (
              <tr key={lead.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900">
                  {lead.nome} {lead.cognome}
                  {lead.azienda && <div className="text-xs text-slate-500 font-normal">{lead.azienda}</div>}
                </td>
                <td className="px-6 py-4 text-slate-600">
                  <div className="flex flex-col gap-1">
                    <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {lead.email}</span>
                    <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {lead.telefono}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <Badge variant={statusColors[lead.stato]}>{lead.stato}</Badge>
                </td>
                <td className="px-6 py-4 font-medium text-slate-700">
                  {lead.valore ? formatCurrency(lead.valore) : '-'}
                </td>
                <td className="px-6 py-4 text-slate-500">
                  {formatDate(lead.dataCreazione)}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 hover:bg-slate-100 rounded-full">
                    <MoreHorizontal className="w-4 h-4 text-slate-500" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {filteredLeads.map((lead) => (
          <Card key={lead.id} className="p-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-semibold text-slate-900">{lead.nome} {lead.cognome}</h3>
                <p className="text-sm text-slate-500">{lead.azienda}</p>
              </div>
              <Badge variant={statusColors[lead.stato]}>{lead.stato}</Badge>
            </div>
            <div className="space-y-2 text-sm text-slate-600 mb-4">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {lead.email}
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                {lead.telefono}
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <span className="font-semibold text-slate-900">{lead.valore ? formatCurrency(lead.valore) : '-'}</span>
              <Button size="sm" variant="outline">Dettagli</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};