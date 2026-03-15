"use client"

import { cn } from "@/lib/utils"
import { useState } from "react"

interface TooltipProps {
  content: string
  children: React.ReactNode
  placement?: "top" | "bottom" | "left" | "right"
  className?: string
}

const placementClasses = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
}

export function Tooltip({ content, children, placement = "top", className }: TooltipProps) {
  const [visible, setVisible] = useState(false)

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div
          className={cn(
            "absolute z-50 whitespace-nowrap rounded-md bg-slate-900 px-2.5 py-1 text-xs text-white shadow-lg",
            placementClasses[placement],
            className
          )}
        >
          {content}
        </div>
      )}
    </div>
  )
}
