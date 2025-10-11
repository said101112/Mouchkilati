import type { LucideIcon } from "lucide-react"

interface BadgeCardProps {
  icon: LucideIcon
  label: string
  color: string
}

export function BadgeCard({ icon: Icon, label, color }: BadgeCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 hover:shadow-md transition-shadow text-center">
      <div className={`${color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3`}>
        <Icon className="text-white" size={28} />
      </div>
      <div className="text-sm font-medium text-text-primary">{label}</div>
    </div>
  )
}
