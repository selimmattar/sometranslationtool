"use client"

import { cn } from "@/lib/utils"
import { ChevronRight } from "lucide-react"
import { useState } from "react"

interface TreeNode {
  label: string
  children?: TreeNode[]
  count?: number
}

interface TreeItemProps {
  node: TreeNode
  depth: number
  selectedPath: string
  onSelect: (path: string) => void
  path: string
}

function TreeItem({ node, depth, selectedPath, onSelect, path }: TreeItemProps) {
  const [expanded, setExpanded] = useState(depth < 2)
  const hasChildren = !!node.children?.length
  const isSelected = selectedPath === path

  return (
    <div>
      <button
        onClick={() => {
          if (hasChildren) setExpanded((v) => !v)
          onSelect(path)
        }}
        className={cn(
          "flex w-full items-center gap-1 rounded-md px-2 py-1.5 text-sm transition-colors text-left",
          isSelected
            ? "bg-blue-100 text-blue-700 font-medium"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        )}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
      >
        <ChevronRight
          className={cn(
            "h-3.5 w-3.5 flex-shrink-0 transition-transform text-slate-400",
            hasChildren ? "visible" : "invisible",
            expanded && "rotate-90"
          )}
        />
        <span className="truncate">{node.label}</span>
        {node.count !== undefined && (
          <span className="ml-auto text-xs text-slate-400">{node.count}</span>
        )}
      </button>
      {hasChildren && expanded && (
        <div>
          {node.children!.map((child) => (
            <TreeItem
              key={child.label}
              node={child}
              depth={depth + 1}
              selectedPath={selectedPath}
              onSelect={onSelect}
              path={`${path}.${child.label}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

interface TranslationTreeProps {
  keys: string[]
  onSelect: (namespace: string) => void
}

function buildTree(keys: string[]): TreeNode[] {
  const root: Record<string, TreeNode & { children: TreeNode[] }> = {}

  for (const key of keys) {
    const parts = key.split(".")
    let current = root

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i]
      if (!current[part]) {
        current[part] = { label: part, children: [], count: 0 }
      }
      current[part].count = (current[part].count ?? 0) + 1
      if (i < parts.length - 1) {
        const node = current[part]
        if (!node.children) node.children = []
        current = Object.fromEntries(node.children.map((c) => [c.label, c as typeof current[string]]))
      }
    }
  }

  return Object.values(root)
}

const EXAMPLE_TREE: TreeNode[] = [
  {
    label: "auth",
    count: 12,
    children: [
      { label: "login", count: 5, children: [{ label: "title", count: 1 }, { label: "button", count: 1 }, { label: "forgot_password", count: 1 }] },
      { label: "register", count: 4 },
      { label: "errors", count: 3 },
    ],
  },
  {
    label: "dashboard",
    count: 18,
    children: [
      { label: "header", count: 6, children: [{ label: "title", count: 1 }, { label: "subtitle", count: 1 }] },
      { label: "sidebar", count: 8, children: [{ label: "logout", count: 1 }, { label: "nav", count: 4 }] },
      { label: "stats", count: 4 },
    ],
  },
  {
    label: "common",
    count: 24,
    children: [
      { label: "actions", count: 10 },
      { label: "errors", count: 8 },
      { label: "labels", count: 6 },
    ],
  },
  {
    label: "settings",
    count: 15,
    children: [
      { label: "profile", count: 6 },
      { label: "notifications", count: 5 },
      { label: "security", count: 4 },
    ],
  },
]

export function TranslationTree({ onSelect }: Pick<TranslationTreeProps, "onSelect">) {
  const [selectedPath, setSelectedPath] = useState("")

  const handleSelect = (path: string) => {
    setSelectedPath(path)
    const topLevel = path.split(".")[0]
    onSelect(topLevel)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-slate-200">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Key Tree</p>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
        {EXAMPLE_TREE.map((node) => (
          <TreeItem
            key={node.label}
            node={node}
            depth={0}
            selectedPath={selectedPath}
            onSelect={handleSelect}
            path={node.label}
          />
        ))}
      </div>
    </div>
  )
}
