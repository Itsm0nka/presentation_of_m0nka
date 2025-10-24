"use client"

import { useEffect, useState } from "react"

export function Preloader() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center z-50 animate-fade-in">
      <div className="text-center">
        <div className="text-4xl font-bold gradient-text mb-4 animate-pulse">{"<\\>"} Loading ideas...</div>
        <div className="flex gap-2 justify-center">
          <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
          <div
            className="w-2 h-2 rounded-full animate-bounce"
            style={{ backgroundColor: "#c0191f", animationDelay: "0.2s" }}
          />
          <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "0.4s" }} />
        </div>
      </div>
    </div>
  )
}
