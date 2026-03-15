"use client"

import { Input } from "@/components/ui/input"
import { TranslationFilter, TranslationStatus } from "../types"
import { Search } from "lucide-react"

interface TranslationFiltersProps {
  filter: TranslationFilter
  namespaces: string[]
  onChange: (filter: TranslationFilter) => void
}

const statusOptions: { value: TranslationStatus | "all"; label: string }[] = [
  { value: "all", label: "All statuses" },
  { value: "missing", label: "Missing" },
  { value: "translated", label: "Translated" },
  { value: "reviewed", label: "Reviewed" },
  { value: "approved", label: "Approved" },
]

export function TranslationFilters({ filter, namespaces, onChange }: TranslationFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="w-64">
        <Input
          placeholder="Search keys..."
          value={filter.search}
          onChange={(e) => onChange({ ...filter, search: e.target.value })}
          leftIcon={<Search className="h-4 w-4" />}
        />
      </div>

      <select
        value={filter.namespace}
        onChange={(e) => onChange({ ...filter, namespace: e.target.value })}
        className="h-9 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">All namespaces</option>
        {namespaces.map((ns) => (
          <option key={ns} value={ns}>
            {ns}
          </option>
        ))}
      </select>

      <select
        value={filter.status}
        onChange={(e) => onChange({ ...filter, status: e.target.value as TranslationStatus | "all" })}
        className="h-9 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {statusOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}
