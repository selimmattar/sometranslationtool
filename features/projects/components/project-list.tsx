"use client"

import { useEffect, useState } from "react"
import { Project } from "../types"
import { projectService } from "../services/projectService"
import { ProjectCard } from "./project-card"
import { Button } from "@/components/ui/button"
import { CreateProjectModal } from "./create-project-modal"
import { Plus, FolderOpen } from "lucide-react"

export function ProjectList() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    projectService.list().then((data) => {
      setProjects(data)
      setLoading(false)
    })
  }, [])

  const handleCreate = (project: Project) => {
    setProjects((prev) => [project, ...prev])
  }

  const handleDelete = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id))
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-52 rounded-xl border border-slate-200 bg-white animate-pulse" />
        ))}
      </div>
    )
  }

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-slate-500">{projects.length} projects</p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>

      {/* Grid */}
      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-white py-20 text-center">
          <FolderOpen className="mb-3 h-10 w-10 text-slate-300" />
          <p className="text-slate-500 font-medium">No projects yet</p>
          <p className="text-sm text-slate-400 mb-4">Create your first project to get started</p>
          <Button onClick={() => setModalOpen(true)}>
            <Plus className="h-4 w-4" />
            Create Project
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onDelete={handleDelete} />
          ))}
        </div>
      )}

      <CreateProjectModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={handleCreate}
      />
    </div>
  )
}
