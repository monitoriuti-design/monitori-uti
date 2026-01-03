import { AlertCircle } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface Problem {
  description: string;
  priority: 'high' | 'medium' | 'low';
}

interface ProblemsListProps {
  problems: Problem[];
}

export function ProblemsList({ problems }: ProblemsListProps) {
  const priorityConfig = {
    high: { label: 'Alta', className: 'bg-red-100 text-red-800 border-red-200' },
    medium: { label: 'Média', className: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
    low: { label: 'Baixa', className: 'bg-green-100 text-green-800 border-green-200' },
  };

  return (
    <Card className="p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center border border-red-200">
          <AlertCircle className="w-5 h-5 text-red-600" />
        </div>
        <h3 className="font-semibold text-gray-900">Lista de Problemas</h3>
      </div>
      
      <div className="space-y-2">
        {problems.map((problem, index) => (
          <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-700 flex-shrink-0">#{index + 1}</span>
            <p className="text-sm text-gray-900 flex-1">{problem.description}</p>
            <Badge variant="outline" className={priorityConfig[problem.priority].className}>
              {priorityConfig[problem.priority].label}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
