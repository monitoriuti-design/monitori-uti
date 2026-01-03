import { LucideIcon } from "lucide-react";

interface NarrativeEvolutionSectionProps {
  title: string;
  icon: LucideIcon;
  narrative: string;
}

export function NarrativeEvolutionSection({ title, icon: Icon, narrative }: NarrativeEvolutionSectionProps) {
  return (
    <div className="mb-6 last:mb-0">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4 text-primary" />
        <h4 className="font-semibold text-sm uppercase">{title}</h4>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed pl-6">
        {narrative}
      </p>
    </div>
  );
}
