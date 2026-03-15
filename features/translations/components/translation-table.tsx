"use client"

import { TranslationEntry, Language } from "../types"
import { TranslationRow } from "./translation-row"
import { translationService } from "../services/translationService"

interface TranslationTableProps {
  entries: TranslationEntry[]
  languages: Language[]
  onUpdate: (keyId: string, language: string, value: string) => void
}

export function TranslationTable({ entries, languages, onUpdate }: TranslationTableProps) {
  const langCodes = languages.map((l) => l.code)

  if (entries.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-400 text-sm">
        No translation keys match your filters.
      </div>
    )
  }

  return (
    <div className="overflow-auto rounded-lg border border-slate-200">
      <table className="w-full min-w-max border-collapse text-left">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <th className="sticky left-0 z-20 bg-slate-50 px-4 py-3 min-w-[200px]">Key</th>
            <th className="px-4 py-3 min-w-[120px]">Namespace</th>
            {languages.map((lang) => (
              <th key={lang.code} className="px-4 py-3 min-w-[180px]">
                <span className="flex items-center gap-1.5">
                  {lang.flag && <span>{lang.flag}</span>}
                  {lang.name}
                </span>
              </th>
            ))}
            <th className="px-4 py-3 min-w-[110px]">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {entries.map((entry) => (
            <TranslationRow
              key={entry.id}
              entry={entry}
              languages={langCodes}
              onUpdate={onUpdate}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
