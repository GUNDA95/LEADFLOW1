import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Plus, ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react';
import { MOCK_APPOINTMENTS } from '../lib/utils';

export const AppointmentsPage = () => {
  const weekDays = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'];
  
  // Generating a fake calendar grid for visual representation
  const days = Array.from({ length: 35 }, (_, i) => {
    const day = i - 2; // Offset to start before 1st
    return day > 0 && day <= 31 ? day : null;
  });

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col md:flex-row gap-6">
      {/* Calendar Area */}
      <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
        {/* Calendar Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-800">Ottobre 2023</h2>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm"><ChevronLeft className="w-4 h-4" /></Button>
            <Button variant="outline" size="sm">Oggi</Button>
            <Button variant="outline" size="sm"><ChevronRight className="w-4 h-4" /></Button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="flex-1 flex flex-col">
          <div className="grid grid-cols-7 border-b border-slate-200">
            {weekDays.map(day => (
              <div key={day} className="py-2 text-center text-sm font-medium text-slate-500">
                {day}
              </div>
            ))}
          </div>
          <div className="flex-1 grid grid-cols-7">
            {days.map((day, idx) => (
              <div key={idx} className="border-b border-r border-slate-100 p-2 min-h-[80px] relative hover:bg-slate-50 transition-colors">
                {day && (
                  <>
                    <span className={`text-sm ${day === 25 ? 'bg-blue-600 text-white w-6 h-6 flex items-center justify-center rounded-full' : 'text-slate-700'}`}>
                      {day}
                    </span>
                    {/* Simulated Events */}
                    {day === 25 && (
                      <div className="mt-1 p-1 text-xs bg-blue-100 text-blue-700 rounded truncate">
                        10:00 Visita Mario
                      </div>
                    )}
                    {day === 26 && (
                      <div className="mt-1 p-1 text-xs bg-green-100 text-green-700 rounded truncate">
                        14:30 Visita Giulia
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Day Details Sidebar */}
      <div className="w-full md:w-80 flex flex-col gap-4">
        <Button variant="primary" className="w-full">
          <Plus className="w-4 h-4 mr-2" />
          Nuovo Appuntamento
        </Button>

        <Card className="flex-1 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <h3 className="font-semibold text-slate-800">25 Ottobre 2023</h3>
            <p className="text-xs text-slate-500">Mercoledì</p>
          </div>
          <div className="p-4 space-y-4 overflow-y-auto flex-1">
            {MOCK_APPOINTMENTS.filter(a => new Date(a.dataOra).getDate() !== 99).slice(0, 3).map((apt) => (
              <div key={apt.id} className="relative pl-4 border-l-2 border-blue-200 py-1">
                <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-blue-500 ring-4 ring-white"></div>
                <p className="text-xs font-semibold text-blue-600 mb-0.5">
                  {new Date(apt.dataOra).toLocaleTimeString('it-IT', {hour: '2-digit', minute:'2-digit'})}
                  <span className="text-slate-400 font-normal ml-1">({apt.durata} min)</span>
                </p>
                <h4 className="font-medium text-slate-800 text-sm">{apt.titolo}</h4>
                <p className="text-xs text-slate-500 mb-2">{apt.leadNome}</p>
                <div className="flex gap-2">
                   <div className="flex items-center text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                     <Clock className="w-3 h-3 mr-1" /> {apt.tipo}
                   </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};