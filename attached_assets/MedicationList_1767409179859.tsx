import { Pill, Syringe } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface Medication {
  name: string;
  dose: string;
  route: string;
  frequency: string;
  type: 'antibiotic' | 'regular';
}

interface MedicationListProps {
  medications: Medication[];
  title: string;
  type: 'antibiotic' | 'regular';
}

export function MedicationList({ medications, title, type }: MedicationListProps) {
  const Icon = type === 'antibiotic' ? Syringe : Pill;
  const color = type === 'antibiotic' ? 'orange' : 'green';
  const bgColor = type === 'antibiotic' ? 'bg-orange-50' : 'bg-green-50';
  const borderColor = type === 'antibiotic' ? 'border-orange-200' : 'border-green-200';
  const textColor = type === 'antibiotic' ? 'text-orange-600' : 'text-green-600';

  return (
    <Card className="p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 ${bgColor} rounded-lg flex items-center justify-center border ${borderColor}`}>
          <Icon className={`w-5 h-5 ${textColor}`} />
        </div>
        <h3 className="font-semibold text-gray-900">{title}</h3>
      </div>
      
      <div className="space-y-3">
        {medications.map((med, index) => (
          <div key={index} className="p-3 border rounded-lg bg-white">
            <div className="flex items-start justify-between mb-2">
              <span className="font-medium text-gray-900">{med.name}</span>
              <Badge variant="outline">{med.route}</Badge>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-gray-500">Dose:</span>{' '}
                <span className="text-gray-900">{med.dose}</span>
              </div>
              <div>
                <span className="text-gray-500">Frequência:</span>{' '}
                <span className="text-gray-900">{med.frequency}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
