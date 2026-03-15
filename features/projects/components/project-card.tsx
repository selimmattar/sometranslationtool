"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dropdown } from "@/components/ui/dropdown"
import { formatDistanceToNow } from "@/lib/format"
import { Project } from "../types"
import { Globe, Key, MoreVertical, AlertCircle } from "lucide-react"
import Link from "next/link"

interface ProjectCardProps {
  project: Project
  onDelete?: (id: string) => void
}

export function ProjectCard({ project, onDelete }: ProjectCardProps) {
  const completionPct =
    project.keysCount > 0
      ? Math.round(((project.keysCount - project.missingCount) / project.keysCount) * 100)
      : 100

  return (
    <div className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <Link
            href={`/projects/${project.id}/translations`}
            className="text-base font-semibold text-slate-900 hover:text-blue-600 transition-colors truncate block"
          >
            {project.name}
          </Link>
          {project.description && (
            <p className="mt-0.5 text-sm text-slate-500 truncate">{project.description}</p>
          )}
        </div>
        {onDelete && (
          <Dropdown
            trigger={
              <button className="rounded-md p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 opacity-0 group-hover:opacity-100 transition-all">
                <MoreVertical className="h-4 w-4" />
              </button>
            }
            items={[
              {
                label: "Open",
                onClick: () => {},
              },
              {
                label: "Settings",
                onClick: () => {},
              },
              {
                label: "Delete",
                danger: true,
                onClick: () => onDelete(project.id),
              },
            ]}
          />
        )}
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 text-sm text-slate-600 mb-4">
        <span className="flex items-center gap-1.5">
          <Globe className="h-4 w-4 text-slate-400" />
          {project.languagesCount} languages
        </span>
        <span className="flex items-center gap-1.5">
          <Key className="h-4 w-4 text-slate-400" />
          {project.keysCount.toLocaleString()} keys
        </span>
        {project.missingCount > 0 && (
          <span className="flex items-center gap-1.5 text-amber-600">
            <AlertCircle className="h-4 w-4" />
            {project.missingCount} missing
          </span>
        )}
      </div>

      {/* Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-slate-500">Completion</span>
          <span className="text-xs font-medium text-slate-700">{completionPct}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-100">
          <div
            className="h-1.5 rounded-full bg-blue-500 transition-all"
            style={{ width: `${completionPct}%` }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100">
        <span className="text-xs text-slate-400">
          Updated {formatDistanceToNow(project.lastUpdatedAt)}
        </span>
        <Link href={`/projects/${project.id}/translations`}>
          <Button size="sm" variant="secondary">
            Open
          </Button>
        </Link>
      </div>
    </div>
  )
}
