import { FlaskConical, ArrowUp, ArrowDown, Check } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface LabResult {
  [key: string]: string | number | undefined;
  data?: string;
}

interface LabResultsProps {
  results: LabResult[];
}

const criticalValues: Record<string, { low?: number; high?: number; criticalLow?: number; criticalHigh?: number }> = {
  k: { low: 3.5, high: 5.0, criticalLow: 3.0, criticalHigh: 6.0 },
  cr: { high: 1.2, criticalHigh: 2.0 },
  hb: { low: 12, criticalLow: 7 },
  plq: { low: 150, criticalLow: 50 },
  na: { low: 135, high: 145, criticalLow: 125, criticalHigh: 155 },
  gli: { low: 70, high: 180, criticalLow: 50, criticalHigh: 250 },
};

function getStatus(key: string, value: number): 'normal' | 'high' | 'low' | 'critical' {
  const rules = criticalValues[key.toLowerCase()];
  if (!rules) return 'normal';
  
  if (rules.criticalLow && value < rules.criticalLow) return 'critical';
  if (rules.criticalHigh && value > rules.criticalHigh) return 'critical';
  if (rules.low && value < rules.low) return 'low';
  if (rules.high && value > rules.high) return 'high';
  return 'normal';
}

export function LabResults({ results }: LabResultsProps) {
  if (results.length === 0) return null;

  const statusConfig = {
    normal: { icon: Check, className: 'bg-green-500/10 text-green-600 border-green-500/20' },
    high: { icon: ArrowUp, className: 'bg-red-500/10 text-red-600 border-red-500/20' },
    low: { icon: ArrowDown, className: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
    critical: { icon: ArrowUp, className: 'bg-destructive/20 text-destructive border-destructive/30 font-bold' },
  };

  return (
    <div className="space-y-4">
      {results.map((labSet, idx) => {
        const entries = Object.entries(labSet).filter(([key]) => key !== 'data');
        
        return (
          <Card key={idx} className="p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-indigo-500/10 rounded-lg flex items-center justify-center border border-indigo-500/20">
                <FlaskConical className="w-5 h-5 text-indigo-500" />
              </div>
              <h3 className="font-semibold">
                Exames {labSet.data ? `- ${labSet.data}` : ''}
              </h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {entries.map(([key, value]) => {
                const numValue = typeof value === 'string' ? parseFloat(value.replace(',', '.')) : value;
                const status = typeof numValue === 'number' && !isNaN(numValue) 
                  ? getStatus(key, numValue) 
                  : 'normal';
                const StatusIcon = statusConfig[status].icon;
                
                return (
                  <div key={key} className="bg-muted/50 p-3 rounded-lg">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-muted-foreground uppercase text-xs font-medium">{key}</span>
                      <Badge variant="outline" className={`px-1.5 py-0 ${statusConfig[status].className}`}>
                        <StatusIcon className="w-3 h-3" />
                      </Badge>
                    </div>
                    <p className={`font-semibold ${status === 'critical' ? 'text-destructive' : ''}`}>
                      {String(value)}
                    </p>
                  </div>
                );
              })}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
