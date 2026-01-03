import { LucideIcon } from "lucide-react";

interface LinearSectionProps {
  title: string;
  icon: LucideIcon;
  children: React.ReactNode;
}

export function LinearSection({ title, icon: Icon, children }: LinearSectionProps) {
  return (
    <section className="bg-card rounded-lg border p-6 mb-6">
      <div className="flex items-center gap-3 mb-4 pb-3 border-b">
        <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary-foreground" />
        </div>
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
      {children}
    </section>
  );
}
