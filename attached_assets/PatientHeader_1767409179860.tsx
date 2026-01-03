import { User, Calendar, Bed, FileText } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface PatientHeaderProps {
  patient: {
    name: string;
    age: number;
    gender: string;
    bed: string;
    record: string;
    admissionDate: string;
    diagnosis: string;
  };
}

export function PatientHeader({ patient }: PatientHeaderProps) {
  return (
    <Card className="p-6 mb-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{patient.name}</h1>
              <div className="flex items-center gap-4 mt-1 text-gray-600">
                <span>{patient.age} anos • {patient.gender}</span>
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  <Bed className="w-3 h-3 mr-1" />
                  Leito {patient.bed}
                </Badge>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Registro</p>
                <p className="font-medium text-gray-900">{patient.record}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Data de Admissão</p>
                <p className="font-medium text-gray-900">{patient.admissionDate}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Diagnóstico Principal</p>
                <p className="font-medium text-gray-900">{patient.diagnosis}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
