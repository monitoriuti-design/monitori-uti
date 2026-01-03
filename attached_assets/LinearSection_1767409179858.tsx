import { LucideIcon } from 'lucide-react';

interface LinearSectionProps {
  title: string;
  icon: LucideIcon;
  children: React.ReactNode;
}

export function LinearSection({ title, icon: Icon, children }: LinearSectionProps) {
  return (
    <section className="bg-white rounded-lg border p-6 mb-6">
      <div className="flex items-center gap-3 mb-4 pb-3 border-b">
        <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center">
          <Icon className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      </div>
      {children}
    </section>
  );
}
