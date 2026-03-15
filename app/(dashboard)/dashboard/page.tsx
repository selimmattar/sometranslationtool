import { ArrowRight, FolderOpen, Globe, Key, TrendingUp } from "lucide-react"
import Link from "next/link"

const stats = [
  { label: "Total Projects", value: "4", icon: <FolderOpen className="h-5 w-5 text-blue-600" />, bg: "bg-blue-50" },
  { label: "Languages", value: "12", icon: <Globe className="h-5 w-5 text-purple-600" />, bg: "bg-purple-50" },
  { label: "Translation Keys", value: "2,632", icon: <Key className="h-5 w-5 text-amber-600" />, bg: "bg-amber-50" },
  { label: "Completion Rate", value: "87%", icon: <TrendingUp className="h-5 w-5 text-green-600" />, bg: "bg-green-50" },
]

const recentActivity = [
  { project: "Web App", action: "18 keys updated in de", time: "2h ago" },
  { project: "Mobile App", action: "Synced from Bitbucket", time: "5h ago" },
  { project: "Marketing Website", action: "3 new keys added", time: "1d ago" },
  { project: "Help Center", action: "FR translations reviewed", time: "2d ago" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-1 text-slate-500">Overview of your translation projects</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className={`mb-3 inline-flex rounded-lg p-2 ${s.bg}`}>{s.icon}</div>
            <p className="text-2xl font-bold text-slate-900">{s.value}</p>
            <p className="mt-0.5 text-sm text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-base font-semibold text-slate-900">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-blue-500" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800">{item.project}</p>
                  <p className="text-xs text-slate-500">{item.action}</p>
                </div>
                <span className="flex-shrink-0 text-xs text-slate-400">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-base font-semibold text-slate-900">Quick Actions</h2>
          <div className="space-y-2">
            {[
              { label: "View all projects", href: "/projects" },
              { label: "Open Translation Editor", href: "/projects/proj_2/translations" },
              { label: "Connect a repository", href: "/repositories" },
              { label: "Manage settings", href: "/settings" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between rounded-lg border border-slate-100 px-4 py-3 text-sm text-slate-700 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 transition-colors"
              >
                {link.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
