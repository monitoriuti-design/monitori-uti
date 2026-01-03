import { List, FileText } from "lucide-react";

interface EvolutionToggleProps {
  mode: "list" | "narrative";
  onToggle: (mode: "list" | "narrative") => void;
}

export function EvolutionToggle({ mode, onToggle }: EvolutionToggleProps) {
  return (
    <div className="inline-flex items-center bg-muted rounded-lg p-1 gap-1">
      <button
        onClick={() => onToggle("list")}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          mode === "list"
            ? "bg-card text-primary shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        }`}
        data-testid="button-toggle-list"
      >
        <List className="w-4 h-4" />
        Lista
      </button>
      <button
        onClick={() => onToggle("narrative")}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          mode === "narrative"
            ? "bg-card text-primary shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        }`}
        data-testid="button-toggle-narrative"
      >
        <FileText className="w-4 h-4" />
        Por Extenso
      </button>
    </div>
  );
}
