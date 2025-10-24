"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink } from "lucide-react"

export function ResourcesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const resources = [
    {
      title: "YouTube Kanallar",
      description: "Dasturlash va IT haqida o'quv videolari",
      link: "https://www.youtube.com",
    },
    {
      title: "Online Kurslar",
      description: "Coursera, Udemy va boshqa platformalarda kurslar",
      link: "https://www.coursera.org",
    },
    {
      title: "Maqolalar",
      description: "Medium, Dev.to va boshqa bloglarda maqolalar",
      link: "https://dev.to",
    },
    {
      title: "Dokumentatsiya",
      description: "Rasmiy dokumentatsiya va API referencelari",
      link: "https://developer.mozilla.org",
    },
    {
      title: "Jamoa",
      description: "Discord, Telegram va boshqa jamoalarda bog'lanish",
      link: "https://discord.com",
    },
    {
      title: "Proyektlar",
      description: "GitHub da amaliy proyektlar va kodlar",
      link: "https://github.com",
    },
  ]

  return (
    <section id="resources" className="section-container" ref={ref}>
      <div className={`transition-all duration-700 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
        <h2 className="text-4xl sm:text-5xl font-bold mb-12 gradient-text text-balance">O'quv resurslar</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource, i) => (
            <a
              key={i}
              href={resource.link}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-effect p-6 rounded-xl hover:bg-white/10 hover:shadow-lg hover:shadow-accent/30 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <h3
                  className="text-lg font-bold text-accent transition-colors"
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#c0191f")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#e51e1b")}
                >
                  {resource.title}
                </h3>
                <ExternalLink size={20} className="text-foreground/50 group-hover:text-accent transition-colors" />
              </div>
              <p className="text-foreground/70">{resource.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
