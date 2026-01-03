import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface EvolutionSectionProps {
  title: string;
  icon: LucideIcon;
  items: Array<{ label: string; value: string; status?: 'normal' | 'alert' | 'warning' }>;
  color?: 'blue' | 'red' | 'green' | 'purple' | 'orange' | 'pink' | 'yellow';
}

export function EvolutionSection({ title, icon: Icon, items, color = 'blue' }: EvolutionSectionProps) {
  const colorClasses = {
    blue: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    red: 'bg-red-500/10 text-red-500 border-red-500/20',
    green: 'bg-green-500/10 text-green-500 border-green-500/20',
    purple: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
    orange: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
    pink: 'bg-pink-500/10 text-pink-500 border-pink-500/20',
    yellow: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  };

  const statusColors = {
    normal: 'bg-green-500/10 text-green-600 border-green-500/20',
    alert: 'bg-red-500/10 text-red-600 border-red-500/20',
    warning: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
  };

  if (items.length === 0) return null;

  return (
    <Card className="p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${colorClasses[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="font-semibold">{title}</h3>
      </div>
      
      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="flex items-start justify-between gap-4">
            <span className="text-sm text-muted-foreground flex-shrink-0">{item.label}:</span>
            <div className="flex-1 text-right">
              {item.status ? (
                <Badge variant="outline" className={statusColors[item.status]}>
                  {item.value}
                </Badge>
              ) : (
                <span className="text-sm">{item.value}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
