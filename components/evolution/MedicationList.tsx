import { Pill, Syringe } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Medication {
  nome: string;
  dose?: string;
  via?: string;
  frequencia?: string;
}

interface MedicationListProps {
  medications: Medication[];
  title: string;
  type?: 'antibiotic' | 'regular';
}

export function MedicationList({ medications, title, type = 'regular' }: MedicationListProps) {
  const Icon = type === 'antibiotic' ? Syringe : Pill;
  const bgColor = type === 'antibiotic' ? 'bg-orange-500/10' : 'bg-green-500/10';
  const borderColor = type === 'antibiotic' ? 'border-orange-500/20' : 'border-green-500/20';
  const textColor = type === 'antibiotic' ? 'text-orange-500' : 'text-green-500';

  if (medications.length === 0) return null;

  return (
    <Card className="p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 ${bgColor} rounded-lg flex items-center justify-center border ${borderColor}`}>
          <Icon className={`w-5 h-5 ${textColor}`} />
        </div>
        <h3 className="font-semibold">{title}</h3>
      </div>
      
      <div className="space-y-3">
        {medications.map((med, index) => (
          <div key={index} className="p-3 border rounded-lg bg-muted/30">
            <div className="flex items-start justify-between gap-2 mb-2 flex-wrap">
              <span className="font-medium">{med.nome}</span>
              {med.via && <Badge variant="outline">{med.via}</Badge>}
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {med.dose && (
                <div>
                  <span className="text-muted-foreground">Dose:</span>{' '}
                  <span>{med.dose}</span>
                </div>
              )}
              {med.frequencia && (
                <div>
                  <span className="text-muted-foreground">Frequencia:</span>{' '}
                  <span>{med.frequencia}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
