import { AlertCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Problem {
  numero?: string;
  descricao: string;
  detalhes?: string;
  priority?: 'high' | 'medium' | 'low';
}

interface ProblemsListProps {
  problems: Problem[];
}

export function ProblemsList({ problems }: ProblemsListProps) {
  const priorityConfig = {
    high: { label: 'Alta', className: 'bg-destructive/10 text-destructive border-destructive/20' },
    medium: { label: 'Media', className: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20' },
    low: { label: 'Baixa', className: 'bg-green-500/10 text-green-600 border-green-500/20' },
  };

  return (
    <Card className="p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center border border-destructive/20">
          <AlertCircle className="w-5 h-5 text-destructive" />
        </div>
        <h3 className="font-semibold">Lista de Problemas</h3>
      </div>
      
      <div className="space-y-2">
        {problems.map((problem, index) => (
          <div key={index} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
            <span className="text-sm font-medium text-muted-foreground flex-shrink-0">
              #{problem.numero || index + 1}
            </span>
            <div className="flex-1">
              <p className="text-sm">{problem.descricao}</p>
              {problem.detalhes && (
                <p className="text-xs text-muted-foreground mt-1">{problem.detalhes}</p>
              )}
            </div>
            {problem.priority && (
              <Badge variant="outline" className={priorityConfig[problem.priority].className}>
                {priorityConfig[problem.priority].label}
              </Badge>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
