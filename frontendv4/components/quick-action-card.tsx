// components/QuickActionCard.tsx
import type { LucideIcon } from "lucide-react";

interface QuickActionCardProps {
  icon: LucideIcon;
  label: string;
  color: string;
}

export function QuickActionCard({ icon: Icon, label, color }: QuickActionCardProps) {
  return (
    <button className="bg-white rounded-xl p-6 hover:shadow-md transition-shadow text-center">
      <div className={`${color} w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3`}>
        <Icon className="text-white" size={24} />
      </div>
      <div className="text-sm font-medium text-text-primary">{label}</div>
    </button>
  );
}
