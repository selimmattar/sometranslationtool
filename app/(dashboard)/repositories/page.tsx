import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GitBranch, Plus, RefreshCw, ExternalLink } from "lucide-react"

const mockRepos = [
  {
    id: "repo_1",
    name: "web-app",
    fullName: "acme-corp/web-app",
    branch: "main",
    translationsPath: "/locales",
    status: "connected" as const,
    lastSyncedAt: "2026-03-09T10:11:00Z",
  },
  {
    id: "repo_2",
    name: "mobile-app",
    fullName: "acme-corp/mobile-app",
    branch: "develop",
    translationsPath: "/src/i18n",
    status: "connected" as const,
    lastSyncedAt: "2026-03-07T17:30:00Z",
  },
  {
    id: "repo_3",
    name: "marketing-site",
    fullName: "acme-corp/marketing-site",
    branch: "main",
    translationsPath: "/public/locales",
    status: "disconnected" as const,
    lastSyncedAt: null,
  },
]

const statusVariant: Record<string, "success" | "danger" | "warning"> = {
  connected: "success",
  disconnected: "danger",
  syncing: "warning",
}

export default function RepositoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Repositories</h1>
          <p className="mt-1 text-slate-500">Connect Bitbucket repositories to sync translation files</p>
        </div>
        <Button>
          <Plus className="h-4 w-4" />
          Connect Repository
        </Button>
      </div>

      <div className="space-y-3">
        {mockRepos.map((repo) => (
          <div
            key={repo.id}
            className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
              <GitBranch className="h-5 w-5 text-slate-600" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-slate-900">{repo.fullName}</p>
                <Badge variant={statusVariant[repo.status]}>{repo.status}</Badge>
              </div>
              <p className="text-sm text-slate-500 mt-0.5">
                Branch: <span className="font-mono">{repo.branch}</span> · Path:{" "}
                <span className="font-mono">{repo.translationsPath}</span>
              </p>
              {repo.lastSyncedAt && (
                <p className="text-xs text-slate-400 mt-0.5">
                  Last synced: {new Date(repo.lastSyncedAt).toLocaleString()}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <RefreshCw className="h-4 w-4" />
                Sync
              </Button>
              <Button variant="outline" size="sm">
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
