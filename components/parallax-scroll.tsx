"use client"

import type React from "react"

import { useEffect, useState } from "react"

export function ParallaxScroll({ children, offset = 0.5 }: { children: React.ReactNode; offset?: number }) {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div style={{ transform: `translateY(${scrollY * offset}px)` }} className="transition-transform duration-100">
      {children}
    </div>
  )
}
