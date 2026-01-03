import { LucideIcon } from 'lucide-react';

interface LinearEvolutionSectionProps {
  title: string;
  icon: LucideIcon;
  items: Array<{ label: string; value: string }>;
}

export function LinearEvolutionSection({ title, icon: Icon, items }: LinearEvolutionSectionProps) {
  return (
    <div className="border-b pb-4 mb-4 last:border-0">
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-5 h-5 text-blue-600" />
        <h3 className="font-semibold text-gray-900">{title}</h3>
      </div>
      
      <div className="ml-7 space-y-1">
        {items.map((item, index) => (
          <p key={index} className="text-sm text-gray-700">
            <span className="font-medium">{item.label}:</span> {item.value}
          </p>
        ))}
      </div>
    </div>
  );
}
