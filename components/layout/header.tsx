"use client"

import { Bell, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

interface HeaderProps {
  title?: string
}

export function Header({ title }: HeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      <div className="flex items-center gap-4">
        {title && <h1 className="text-xl font-semibold text-slate-900">{title}</h1>}
      </div>
      <div className="flex items-center gap-3">
        <div className="w-64">
          <Input
            placeholder="Search..."
            leftIcon={<Search className="h-4 w-4" />}
            className="h-8"
          />
        </div>
        <button className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-blue-600" />
        </button>
      </div>
    </header>
  )
}
