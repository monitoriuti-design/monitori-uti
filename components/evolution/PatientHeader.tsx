import { User, Calendar, Bed, FileText } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface PatientHeaderProps {
  patient: {
    name: string;
    age?: number;
    gender?: string;
    bed: string;
    record?: string;
    admissionDate: string;
    diagnosis?: string;
    daysAdmitted?: number;
  };
}

export function PatientHeader({ patient }: PatientHeaderProps) {
  return (
    <Card className="p-6 mb-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold" data-testid="text-patient-name">{patient.name}</h1>
              <div className="flex items-center gap-4 mt-1 text-muted-foreground flex-wrap">
                {patient.age && patient.gender && (
                  <span>{patient.age} anos - {patient.gender}</span>
                )}
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                  <Bed className="w-3 h-3 mr-1" />
                  Leito {patient.bed}
                </Badge>
                {patient.daysAdmitted && (
                  <Badge variant="secondary">
                    D{patient.daysAdmitted}
                  </Badge>
                )}
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
            {patient.record && (
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Registro</p>
                  <p className="font-medium">{patient.record}</p>
                </div>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Data de Admissao</p>
                <p className="font-medium">{patient.admissionDate}</p>
              </div>
            </div>
            {patient.diagnosis && (
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Diagnostico Principal</p>
                  <p className="font-medium">{patient.diagnosis}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
