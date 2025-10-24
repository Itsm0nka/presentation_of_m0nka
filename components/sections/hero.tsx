"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { EasterEgg } from "@/components/easter-egg"

export function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      style={{
        background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(229, 30, 27, 0.15) 0%, transparent 50%), 
                     linear-gradient(135deg, #282f32 0%, #1a1f22 50%, #371211 100%)`,
      }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl animate-float"
          style={{ backgroundColor: "rgba(192, 25, 31, 0.05)", animationDelay: "1s" }}
        />
      </div>

      <div className="relative z-10 section-container text-center">
        <div className="animate-blur-in">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 gradient-text text-balance">
            Zamonaviy kasblar: <EasterEgg /> va raqamli dunyo
          </h1>

          <p className="text-xl sm:text-2xl text-foreground/80 mb-8 max-w-3xl mx-auto text-balance">
            Bugun o'rgan, ertaga o'zgartir.
          </p>

          <p className="text-lg text-foreground/60 mb-12 max-w-2xl mx-auto">
            Dasturlash, sun'iy intellekt va raqamli texnologiyalar dunyosiga xush kelibsiz.

            Razrab = Baxrom, Abdumalik, ...
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#what-is-it"
              className="button-glow px-8 py-4 bg-accent text-background font-semibold rounded-lg transition-all duration-300"
              style={{ "--hover-bg": "#c0191f" } as React.CSSProperties}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#c0191f")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#e51e1b")}
            >
              Boshlanish
            </a>
            <a
              href="#resources"
              className="button-glow px-8 py-4 glass-effect text-foreground font-semibold rounded-lg hover:bg-white/10 transition-all duration-300"
            >
              Resurslar
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-accent rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-accent rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
