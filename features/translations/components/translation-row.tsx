"use client"

import { cn } from "@/lib/utils"
import { TranslationEntry, TranslationStatus } from "../types"
import { useState, useRef } from "react"
import { translationService } from "../services/translationService"
import { Badge } from "@/components/ui/badge"

interface TranslationRowProps {
  entry: TranslationEntry
  languages: string[]
  onUpdate: (keyId: string, language: string, value: string) => void
}

const statusBadgeVariant: Record<TranslationStatus, "success" | "info" | "warning" | "danger"> = {
  approved: "success",
  reviewed: "info",
  translated: "warning",
  missing: "danger",
}

function EditableCell({
  value,
  onSave,
  isMissing,
}: {
  value: string
  onSave: (v: string) => void
  isMissing: boolean
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const handleDoubleClick = () => {
    setDraft(value)
    setEditing(true)
    setTimeout(() => inputRef.current?.focus(), 10)
  }

  const handleBlur = () => {
    setEditing(false)
    if (draft !== value) onSave(draft)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      inputRef.current?.blur()
    }
    if (e.key === "Escape") {
      setDraft(value)
      setEditing(false)
    }
  }

  if (editing) {
    return (
      <textarea
        ref={inputRef}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        rows={2}
        className="w-full resize-none rounded border border-blue-400 bg-blue-50 px-2 py-1 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    )
  }

  return (
    <div
      onDoubleClick={handleDoubleClick}
      title="Double-click to edit"
      className={cn(
        "cursor-text rounded px-2 py-1 text-sm min-h-[32px] hover:bg-slate-50 transition-colors",
        isMissing ? "text-slate-300 italic" : "text-slate-800"
      )}
    >
      {value || "— empty —"}
    </div>
  )
}

export function TranslationRow({ entry, languages, onUpdate }: TranslationRowProps) {
  const overallStatus: TranslationStatus = languages.some(
    (lang) => !entry.translations[lang] || entry.translations[lang].status === "missing"
  )
    ? "missing"
    : languages.every((lang) => entry.translations[lang]?.status === "approved")
    ? "approved"
    : "translated"

  return (
    <tr className="group border-b border-slate-100 hover:bg-blue-50/30 transition-colors">
      {/* Key */}
      <td className="sticky left-0 z-10 bg-white group-hover:bg-blue-50/30 px-4 py-2 transition-colors">
        <div className="flex flex-col">
          <span className="font-mono text-sm font-medium text-slate-800">{entry.key}</span>
          {entry.description && (
            <span className="text-xs text-slate-400 mt-0.5">{entry.description}</span>
          )}
        </div>
      </td>
      {/* Namespace */}
      <td className="px-4 py-2">
        <Badge variant="outline">{entry.namespace}</Badge>
      </td>
      {/* Language cells */}
      {languages.map((lang) => {
        const t = entry.translations[lang]
        return (
          <td key={lang} className="px-2 py-1 min-w-[180px]">
            <EditableCell
              value={t?.value ?? ""}
              isMissing={!t?.value}
              onSave={(v) => onUpdate(entry.id, lang, v)}
            />
          </td>
        )
      })}
      {/* Status */}
      <td className="px-4 py-2">
        <Badge variant={statusBadgeVariant[overallStatus]}>
          {overallStatus}
        </Badge>
      </td>
    </tr>
  )
}
