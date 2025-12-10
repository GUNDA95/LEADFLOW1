import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { AIMessageGenerator } from '../components/ai/AIMessageGenerator';
import { UserX, RefreshCcw, CalendarX, Archive } from 'lucide-react';
import { MOCK_APPOINTMENTS, formatCurrency, formatDateTime } from '../lib/utils';

export const NoShowPage = () => {
  const noShows = MOCK_APPOINTMENTS.filter(apt => apt.stato === 'noshow');
  const [selectedLead, setSelectedLead] = useState<{name: string, id: string} | null>(null);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-red-50 border-red-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-600">No-Show Totali</p>
                <p className="text-2xl font-bold text-red-900">{noShows.length}</p>
              </div>
              <UserX className="h-8 w-8 text-red-300" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-orange-50 border-orange-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-600">Fatturato a Rischio</p>
                <p className="text-2xl font-bold text-orange-900">{formatCurrency(noShows.length * 150)}</p>
              </div>
              <CalendarX className="h-8 w-8 text-orange-300" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-green-50 border-green-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Tasso Recupero</p>
                <p className="text-2xl font-bold text-green-900">45%</p>
              </div>
              <RefreshCcw className="h-8 w-8 text-green-300" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-800">Azioni Richieste</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {noShows.map(apt => (
            <Card key={apt.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg">{apt.leadNome}</h3>
                    <p className="text-sm text-slate-500">{apt.titolo}</p>
                  </div>
                  <Badge variant="danger">No-Show</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm text-slate-600">
                    <CalendarX className="w-4 h-4 mr-2 text-red-400" />
                    {formatDateTime(apt.dataOra)}
                  </div>
                  <p className="text-sm text-slate-600 italic border-l-2 border-slate-200 pl-3">
                    "Cliente non si è presentato e non risponde al telefono."
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button 
                    className="flex-1" 
                    variant="primary" 
                    size="sm"
                    onClick={() => setSelectedLead({ name: apt.leadNome, id: apt.leadId })}
                  >
                    <RefreshCcw className="w-3 h-3 mr-2" />
                    Recupera con AI
                  </Button>
                  <Button variant="outline" size="sm">
                    <Archive className="w-3 h-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Modal 
        isOpen={!!selectedLead} 
        onClose={() => setSelectedLead(null)} 
        title={`Recupera ${selectedLead?.name}`}
      >
        {selectedLead && (
          <AIMessageGenerator 
            leadName={selectedLead.name} 
            type="recovery" 
            onClose={() => setSelectedLead(null)} 
          />
        )}
      </Modal>
    </div>
  );
};