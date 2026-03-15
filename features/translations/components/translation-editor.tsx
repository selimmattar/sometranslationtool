"use client"

import { useEffect, useState, useCallback } from "react"
import { TranslationEntry, TranslationFilter, Language } from "../types"
import { translationService, SUPPORTED_LANGUAGES } from "../services/translationService"
import { TranslationTable } from "./translation-table"
import { TranslationFilters } from "./translation-filters"
import { TranslationTree } from "./translation-tree"

interface TranslationEditorProps {
  projectId: string
}

const DEFAULT_LANGUAGES: Language[] = SUPPORTED_LANGUAGES.slice(0, 3)

const DEFAULT_FILTER: TranslationFilter = {
  search: "",
  namespace: "all",
  status: "all",
}

export function TranslationEditor({ projectId }: TranslationEditorProps) {
  const [entries, setEntries] = useState<TranslationEntry[]>([])
  const [filter, setFilter] = useState<TranslationFilter>(DEFAULT_FILTER)
  const [loading, setLoading] = useState(true)
  const namespaces = translationService.getNamespaces()

  const loadEntries = useCallback(
    async (currentFilter: TranslationFilter) => {
      setLoading(true)
      const data = await translationService.list(projectId, currentFilter)
      setEntries(data)
      setLoading(false)
    },
    [projectId]
  )

  useEffect(() => {
    loadEntries(filter)
  }, [filter, loadEntries])

  const handleUpdate = async (keyId: string, language: string, value: string) => {
    await translationService.updateTranslation(keyId, language, value)
    setEntries((prev) =>
      prev.map((e) => {
        if (e.id !== keyId) return e
        return {
          ...e,
          translations: {
            ...e.translations,
            [language]: { keyId, language, value, status: value ? "translated" : "missing" },
          },
        }
      })
    )
  }

  const handleTreeSelect = (namespace: string) => {
    setFilter((f) => ({ ...f, namespace }))
  }

  return (
    <div className="flex h-full gap-4">
      {/* Tree Explorer */}
      <aside className="hidden xl:flex w-52 flex-shrink-0 flex-col rounded-lg border border-slate-200 bg-white">
        <TranslationTree onSelect={handleTreeSelect} />
      </aside>

      {/* Main editor area */}
      <div className="flex flex-1 flex-col gap-4 min-w-0">
        {/* Header toolbar */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <TranslationFilters
            filter={filter}
            namespaces={namespaces}
            onChange={setFilter}
          />
          <div className="text-sm text-slate-500">
            {loading ? "Loading..." : `${entries.length} keys`}
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex-1 space-y-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-12 rounded-lg bg-slate-100 animate-pulse" />
            ))}
          </div>
        ) : (
          <TranslationTable
            entries={entries}
            languages={DEFAULT_LANGUAGES}
            onUpdate={handleUpdate}
          />
        )}
      </div>
    </div>
  )
}
