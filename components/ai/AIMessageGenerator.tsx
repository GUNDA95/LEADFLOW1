import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Wand2, Send, Copy, RefreshCw } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

interface AIMessageGeneratorProps {
  leadName: string;
  type: 'confirmation' | 'reminder_24' | 'reminder_2' | 'recovery';
  onClose: () => void;
}

export const AIMessageGenerator = ({ leadName, type, onClose }: AIMessageGeneratorProps) => {
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [message, setMessage] = useState('');
  const [tone, setTone] = useState<'formal' | 'friendly'>('friendly');
  const { showToast } = useToast();

  const generateMessage = async () => {
    setIsGenerating(true);
    // Simulate AI delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    let baseMessage = "";
    if (type === 'recovery') {
      baseMessage = tone === 'formal' 
        ? `Gentile ${leadName}, abbiamo notato che non è riuscito a presenziare all'appuntamento odierno. Ci terremmo a riprogrammare la sua visita. Quando sarebbe disponibile?`
        : `Ciao ${leadName}! 😔 Ci è dispiaciuto non vederti oggi. Tutto bene? Facci sapere quando vuoi recuperare l'appuntamento, ti aspettiamo!`;
    } else if (type === 'confirmation') {
      baseMessage = tone === 'formal'
        ? `Gentile ${leadName}, le confermiamo il suo appuntamento. A presto.`
        : `Ciao ${leadName}! Appuntamento confermato ✅ Non vediamo l'ora di vederti!`;
    }
    
    setMessage(baseMessage);
    setIsGenerating(false);
    setStep(2);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(message);
    showToast("Messaggio copiato!", "success");
  };

  const handleSend = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
    onClose();
  };

  return (
    <div className="space-y-4">
      {step === 1 && (
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Tono della conversazione</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setTone('formal')}
                className={`p-3 border rounded-lg text-sm font-medium transition-all ${tone === 'formal' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-200 hover:border-slate-300'}`}
              >
                Formale
              </button>
              <button
                onClick={() => setTone('friendly')}
                className={`p-3 border rounded-lg text-sm font-medium transition-all ${tone === 'friendly' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-200 hover:border-slate-300'}`}
              >
                Amichevole
              </button>
            </div>
          </div>
          <Button onClick={generateMessage} isLoading={isGenerating} className="w-full" variant="primary">
            <Wand2 className="w-4 h-4 mr-2" />
            Genera Messaggio con AI
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 relative">
            <div className="absolute top-0 right-0 p-2 bg-green-100 rounded-bl-lg text-xs text-green-800 font-medium">
              Anteprima WhatsApp
            </div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-transparent border-none resize-none focus:ring-0 text-slate-800 text-sm mt-4"
              rows={4}
            />
          </div>
          
          <div className="flex gap-2">
            <Button onClick={() => setStep(1)} variant="ghost" className="flex-1">
              <RefreshCw className="w-4 h-4 mr-2" />
              Rigenera
            </Button>
            <Button onClick={handleCopy} variant="secondary" className="flex-1">
              <Copy className="w-4 h-4 mr-2" />
              Copia
            </Button>
          </div>
          <Button onClick={handleSend} variant="primary" className="w-full bg-green-600 hover:bg-green-700">
            <Send className="w-4 h-4 mr-2" />
            Apri WhatsApp
          </Button>
        </div>
      )}
    </div>
  );
};