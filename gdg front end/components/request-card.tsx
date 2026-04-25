import { Badge } from "@/components/ui/badge"
import type { Request } from "@/lib/api"

interface RequestCardProps {
  request: Request
}

const urgencyColors = {
  low: "bg-success/20 text-success border-success/30",
  medium: "bg-warning/20 text-warning border-warning/30",
  high: "bg-destructive/20 text-destructive border-destructive/30",
}

export function RequestCard({ request }: RequestCardProps) {
  return (
    <div className="glass-card rounded-xl p-5 space-y-4 transition-transform hover:scale-[1.02]">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold flex-1 min-w-0 truncate">{request.title}</h3>
        <Badge className={urgencyColors[request.urgency_level]}>
          {request.urgency_level}
        </Badge>
      </div>

      <p className="text-sm text-muted-foreground line-clamp-3">
        {request.description}
      </p>

      <div className="flex flex-wrap gap-1.5 pt-1">
        {request.required_skills.map((skill) => (
          <Badge key={skill} variant="secondary" className="text-xs">
            {skill}
          </Badge>
        ))}
      </div>
    </div>
  )
}
