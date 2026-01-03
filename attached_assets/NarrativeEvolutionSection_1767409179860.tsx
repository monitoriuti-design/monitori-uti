import { LucideIcon } from 'lucide-react';

interface NarrativeEvolutionSectionProps {
  title: string;
  icon: LucideIcon;
  narrative: string;
}

export function NarrativeEvolutionSection({ title, icon: Icon, narrative }: NarrativeEvolutionSectionProps) {
  return (
    <div className="mb-6 last:mb-0">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4 text-blue-600" />
        <h4 className="font-semibold text-gray-900 text-sm uppercase">{title}</h4>
      </div>
      <p className="text-sm text-gray-700 leading-relaxed pl-6">
        {narrative}
      </p>
    </div>
  );
}
