"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Modal } from "@/components/ui/modal"
import { useState } from "react"
import { CreateProjectInput, Project } from "../types"
import { projectService } from "../services/projectService"

interface CreateProjectModalProps {
  open: boolean
  onClose: () => void
  onCreate: (project: Project) => void
}

export function CreateProjectModal({ open, onClose, onCreate }: CreateProjectModalProps) {
  const [form, setForm] = useState<CreateProjectInput>({ name: "", description: "" })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) {
      setError("Project name is required")
      return
    }
    setLoading(true)
    setError(null)
    try {
      const project = await projectService.create(form)
      onCreate(project)
      setForm({ name: "", description: "" })
      onClose()
    } catch {
      setError("Failed to create project. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Create Project" size="md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          id="project-name"
          label="Project Name"
          placeholder="e.g. Marketing Website"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          error={error ?? undefined}
          autoFocus
        />
        <div className="flex flex-col gap-1">
          <label htmlFor="project-desc" className="text-sm font-medium text-slate-700">
            Description <span className="text-slate-400">(optional)</span>
          </label>
          <textarea
            id="project-desc"
            placeholder="Short description of this project"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            rows={3}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={loading}>
            Create Project
          </Button>
        </div>
      </form>
    </Modal>
  )
}
