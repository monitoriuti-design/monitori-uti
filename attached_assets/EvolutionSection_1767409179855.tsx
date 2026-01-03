import { LucideIcon } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface EvolutionSectionProps {
  title: string;
  icon: LucideIcon;
  items: Array<{ label: string; value: string; status?: 'normal' | 'alert' | 'warning' }>;
  color?: string;
}

export function EvolutionSection({ title, icon: Icon, items, color = 'blue' }: EvolutionSectionProps) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    orange: 'bg-orange-50 text-orange-600 border-orange-200',
  };

  const statusColors = {
    normal: 'bg-green-100 text-green-800 border-green-200',
    alert: 'bg-red-100 text-red-800 border-red-200',
    warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  };

  return (
    <Card className="p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClasses[color as keyof typeof colorClasses] || colorClasses.blue}`}>
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="font-semibold text-gray-900">{title}</h3>
      </div>
      
      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="flex items-start justify-between gap-4">
            <span className="text-sm text-gray-600 flex-shrink-0">{item.label}:</span>
            <div className="flex-1 text-right">
              {item.status ? (
                <Badge variant="outline" className={statusColors[item.status]}>
                  {item.value}
                </Badge>
              ) : (
                <span className="text-sm text-gray-900">{item.value}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
