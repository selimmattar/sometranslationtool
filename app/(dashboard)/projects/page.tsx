import { ProjectList } from "@/features/projects/components/project-list"

export const metadata = { title: "Projects — i18n Studio" }

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
        <p className="mt-1 text-slate-500">Manage your translation projects</p>
      </div>
      <ProjectList />
    </div>
  )
}
