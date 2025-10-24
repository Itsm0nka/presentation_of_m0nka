"use client"

import { useEffect, useRef, useState } from "react"
import { Mail, Github, Send } from "lucide-react"

export function ContactSection() {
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

  return (
    <section id="contact" className="section-container" ref={ref}>
      <div className={`transition-all duration-700 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
        <h2 className="text-4xl sm:text-5xl font-bold mb-12 gradient-text text-balance text-center">Aloqa</h2>

        <div className="max-w-2xl mx-auto">
          <div className="glass-effect p-8 rounded-xl text-center mb-8">
            <p className="text-xl text-foreground/80 mb-8">Fikrlaringiz bormi? Biz bilan bog'laning.</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:contact@zamonaviykasblar.uz"
                className="button-glow flex items-center justify-center gap-2 px-6 py-3 glass-effect rounded-lg hover:bg-white/10 transition-all duration-300"
              >
                <Mail size={20} />
                Email
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="button-glow flex items-center justify-center gap-2 px-6 py-3 glass-effect rounded-lg hover:bg-white/10 transition-all duration-300"
              >
                <Github size={20} />
                GitHub
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                className="button-glow flex items-center justify-center gap-2 px-6 py-3 glass-effect rounded-lg hover:bg-white/10 transition-all duration-300"
              >
                <Send size={20} />
                Telegram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
