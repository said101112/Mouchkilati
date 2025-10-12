import { FileText, CheckCircle, AlertCircle, MessageSquare, Award } from "lucide-react"

const activities = [
  {
    id: 1,
    icon: FileText,
    color: "bg-accent-blue",
    title: "New report submitted",
    description: "Pothole on Main Street reported",
    time: "2 hours ago",
  },
  {
    id: 2,
    icon: CheckCircle,
    color: "bg-primary",
    title: "Report resolved",
    description: "Streetlight repair completed",
    time: "5 hours ago",
  },
  {
    id: 3,
    icon: Award,
    color: "bg-accent-orange",
    title: "Badge earned",
    description: 'You earned "Community Helper" badge',
    time: "1 day ago",
  },
  {
    id: 4,
    icon: MessageSquare,
    color: "bg-accent-purple",
    title: "New comment",
    description: "Sarah commented on your report",
    time: "2 days ago",
  },
  {
    id: 5,
    icon: AlertCircle,
    color: "bg-accent-orange",
    title: "Report update",
    description: "Park maintenance in progress",
    time: "3 days ago",
  },
]

export function ActivityFeed() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-text-primary">Recent Activity</h3>
        <button className="text-primary text-sm hover:underline">View all</button>
      </div>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-4">
            <div className={`${activity.color} w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0`}>
              <activity.icon className="text-white" size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-text-primary text-sm">{activity.title}</div>
              <div className="text-text-secondary text-sm">{activity.description}</div>
            </div>
            <div className="text-xs text-text-muted whitespace-nowrap">{activity.time}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
