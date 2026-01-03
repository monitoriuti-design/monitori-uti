import { List, FileText } from 'lucide-react';

interface EvolutionToggleProps {
  mode: 'list' | 'narrative';
  onToggle: (mode: 'list' | 'narrative') => void;
}

export function EvolutionToggle({ mode, onToggle }: EvolutionToggleProps) {
  return (
    <div className="inline-flex items-center bg-gray-100 rounded-lg p-1 gap-1">
      <button
        onClick={() => onToggle('list')}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          mode === 'list'
            ? 'bg-white text-blue-700 shadow-sm'
            : 'text-gray-600 hover:text-gray-900'
        }`}
      >
        <List className="w-4 h-4" />
        Lista
      </button>
      <button
        onClick={() => onToggle('narrative')}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          mode === 'narrative'
            ? 'bg-white text-blue-700 shadow-sm'
            : 'text-gray-600 hover:text-gray-900'
        }`}
      >
        <FileText className="w-4 h-4" />
        Por Extenso
      </button>
    </div>
  );
}
