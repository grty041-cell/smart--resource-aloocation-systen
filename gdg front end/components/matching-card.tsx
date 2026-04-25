import { Users, MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { findMatchingSkills, type Request, type Volunteer } from "@/lib/api"

interface MatchingCardProps {
  request: Request
  volunteers: Volunteer[]
}

const urgencyColors = {
  low: "bg-success/20 text-success border-success/30",
  medium: "bg-warning/20 text-warning border-warning/30",
  high: "bg-destructive/20 text-destructive border-destructive/30",
}

export function MatchingCard({ request, volunteers }: MatchingCardProps) {
  return (
    <div className="glass-card rounded-xl p-5 space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate">{request.title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
            {request.description}
          </p>
        </div>
        <Badge className={urgencyColors[request.urgency_level]}>
          {request.urgency_level}
        </Badge>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {request.required_skills.map((skill) => (
          <Badge key={skill} variant="secondary" className="text-xs">
            {skill}
          </Badge>
        ))}
      </div>

      <div className="border-t border-border/50 pt-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
          <Users className="h-4 w-4" />
          <span>{volunteers.length} matching volunteer{volunteers.length !== 1 ? "s" : ""}</span>
        </div>
        <div className="space-y-2">
          {volunteers.slice(0, 3).map((volunteer) => {
            const matchedSkills = findMatchingSkills(
              volunteer.skills,
              request.required_skills
            )
            return (
              <div
                key={volunteer.id ?? volunteer.name}
                className="flex items-center justify-between p-2 rounded-lg bg-secondary/30"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{volunteer.name}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{volunteer.location}</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  {matchedSkills.map((skill) => (
                    <Badge
                      key={skill}
                      className="bg-primary/20 text-primary border-primary/30 text-xs"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )
          })}
          {volunteers.length > 3 && (
            <p className="text-xs text-muted-foreground text-center pt-1">
              +{volunteers.length - 3} more
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
