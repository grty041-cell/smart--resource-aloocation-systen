"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import type { Request } from "@/lib/api"

interface RequestFormProps {
  onSubmit: (request: Omit<Request, "id">) => Promise<void>
  onCancel: () => void
}

export function RequestForm({ onSubmit, onCancel }: RequestFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [requiredSkills, setRequiredSkills] = useState("")
  const [urgencyLevel, setUrgencyLevel] = useState<"low" | "medium" | "high">("medium")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const request = {
      title: title.trim(),
      description: description.trim(),
      required_skills: requiredSkills.split(",").map((s) => s.trim()).filter(Boolean),
      urgency_level: urgencyLevel,
    }

    await onSubmit(request)
    setIsSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Medical supplies needed"
            required
            className="glass-input"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="urgency">Urgency Level</Label>
          <Select value={urgencyLevel} onValueChange={(v: "low" | "medium" | "high") => setUrgencyLevel(v)}>
            <SelectTrigger className="glass-input">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the request in detail..."
          rows={3}
          required
          className="glass-input resize-none"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="skills">Required Skills (comma separated)</Label>
        <Input
          id="skills"
          value={requiredSkills}
          onChange={(e) => setRequiredSkills(e.target.value)}
          placeholder="first aid, driving, logistics"
          required
          className="glass-input"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={isSubmitting} className="flex-1">
          {isSubmitting ? (
            <>
              <Spinner className="h-4 w-4 mr-2" />
              Adding...
            </>
          ) : (
            "Add Request"
          )}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
