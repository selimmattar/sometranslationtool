import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

const mockLanguages = [
  { code: "en", name: "English", flag: "🇺🇸", translated: 342, total: 342, isBase: true },
  { code: "de", name: "German", flag: "🇩🇪", translated: 324, total: 342, isBase: false },
  { code: "fr", name: "French", flag: "🇫🇷", translated: 300, total: 342, isBase: false },
  { code: "es", name: "Spanish", flag: "🇪🇸", translated: 210, total: 342, isBase: false },
  { code: "pt", name: "Portuguese", flag: "🇧🇷", translated: 180, total: 342, isBase: false },
]

export default function LanguagesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Languages</h2>
          <p className="text-sm text-slate-500">{mockLanguages.length} languages configured</p>
        </div>
        <Button>
          <Plus className="h-4 w-4" />
          Add Language
        </Button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-5 py-3 text-left">Language</th>
              <th className="px-5 py-3 text-left">Code</th>
              <th className="px-5 py-3 text-left">Progress</th>
              <th className="px-5 py-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mockLanguages.map((lang) => {
              const pct = Math.round((lang.translated / lang.total) * 100)
              return (
                <tr key={lang.code} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3">
                    <span className="flex items-center gap-2 font-medium text-slate-800">
                      <span>{lang.flag}</span>
                      {lang.name}
                      {lang.isBase && <Badge variant="info">Base</Badge>}
                    </span>
                  </td>
                  <td className="px-5 py-3 font-mono text-slate-500">{lang.code}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-1.5 w-32 rounded-full bg-slate-100">
                        <div
                          className="h-1.5 rounded-full bg-blue-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500">{pct}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <Badge variant={pct === 100 ? "success" : pct > 60 ? "warning" : "danger"}>
                      {pct === 100 ? "Complete" : `${lang.total - lang.translated} missing`}
                    </Badge>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
