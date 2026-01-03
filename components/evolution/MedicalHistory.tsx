import { FileText } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface MedicalHistoryProps {
  content: string;
}

export function MedicalHistory({ content }: MedicalHistoryProps) {
  if (!content) return null;
  
  return (
    <Card className="p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center border border-purple-500/20">
          <FileText className="w-5 h-5 text-purple-500" />
        </div>
        <h3 className="font-semibold">Historico da Admissao</h3>
      </div>
      
      <div className="prose prose-sm max-w-none dark:prose-invert">
        <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
          {content}
        </p>
      </div>
    </Card>
  );
}
