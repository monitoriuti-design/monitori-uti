import { FlaskConical } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface LabResult {
  test: string;
  value: string;
  unit: string;
  reference: string;
  status: 'normal' | 'high' | 'low';
}

interface LabResultsProps {
  results: LabResult[];
}

export function LabResults({ results }: LabResultsProps) {
  const statusConfig = {
    normal: { icon: '✓', className: 'bg-green-100 text-green-800 border-green-200' },
    high: { icon: '↑', className: 'bg-red-100 text-red-800 border-red-200' },
    low: { icon: '↓', className: 'bg-blue-100 text-blue-800 border-blue-200' },
  };

  return (
    <Card className="p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center border border-indigo-200">
          <FlaskConical className="w-5 h-5 text-indigo-600" />
        </div>
        <h3 className="font-semibold text-gray-900">Exames Complementares</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2 text-gray-600 font-medium">Exame</th>
              <th className="text-right py-2 text-gray-600 font-medium">Resultado</th>
              <th className="text-right py-2 text-gray-600 font-medium">Referência</th>
              <th className="text-center py-2 text-gray-600 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result, index) => (
              <tr key={index} className="border-b last:border-0">
                <td className="py-3 text-gray-900">{result.test}</td>
                <td className="py-3 text-right text-gray-900 font-medium">
                  {result.value} {result.unit}
                </td>
                <td className="py-3 text-right text-gray-600 text-xs">{result.reference}</td>
                <td className="py-3 text-center">
                  <Badge variant="outline" className={statusConfig[result.status].className}>
                    {statusConfig[result.status].icon}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
