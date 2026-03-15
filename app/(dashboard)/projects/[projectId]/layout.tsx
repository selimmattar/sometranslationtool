"use client"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { usePathname, useParams } from "next/navigation"
import { cn } from "@/lib/utils"

const tabs = [
  { label: "Translations", segment: "translations" },
  { label: "Languages", segment: "languages" },
  { label: "Settings", segment: "settings" },
]

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const params = useParams()
  const projectId = params.projectId as string

  return (
    <div className="space-y-0 -m-6">
      {/* Project sub-nav */}
      <div className="border-b border-slate-200 bg-white px-6 pt-6">
        <div className="flex items-center gap-6">
          {tabs.map((tab) => {
            const href = `/projects/${projectId}/${tab.segment}`
            const isActive = pathname.endsWith(tab.segment)
            return (
              <Link
                key={tab.segment}
                href={href}
                className={cn(
                  "border-b-2 pb-3 text-sm font-medium transition-colors",
                  isActive
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                )}
              >
                {tab.label}
              </Link>
            )
          })}
        </div>
      </div>
      <div className="p-6">{children}</div>
    </div>
  )
}
