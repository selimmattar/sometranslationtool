import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function ProjectSettingsPage() {
  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Project Settings</h2>
        <p className="text-sm text-slate-500">Manage configuration for this project</p>
      </div>

      {/* General */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <h3 className="text-base font-semibold text-slate-800">General</h3>
        <Input id="name" label="Project Name" defaultValue="Web App" />
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">Description</label>
          <textarea
            rows={2}
            defaultValue="Core product SaaS translations"
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>
        <div className="flex justify-end">
          <Button>Save Changes</Button>
        </div>
      </section>

      {/* Danger zone */}
      <section className="rounded-xl border border-red-200 bg-white p-6 space-y-3">
        <h3 className="text-base font-semibold text-red-700">Danger Zone</h3>
        <p className="text-sm text-slate-500">
          Deleting a project will permanently remove all translation keys, translations, and
          associated repositories. This action cannot be undone.
        </p>
        <Button variant="danger">Delete Project</Button>
      </section>
    </div>
  )
}
