import { FileText } from 'lucide-react';
import { Card } from './ui/card';

interface MedicalHistoryProps {
  content: string;
}

export function MedicalHistory({ content }: MedicalHistoryProps) {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center border border-purple-200">
          <FileText className="w-5 h-5 text-purple-600" />
        </div>
        <h3 className="font-semibold text-gray-900">Histórico da Admissão</h3>
      </div>
      
      <div className="prose prose-sm max-w-none">
        <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
          {content}
        </p>
      </div>
    </Card>
  );
}
