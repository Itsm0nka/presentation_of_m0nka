"use client"

import { useEffect, useRef, useState } from "react"

export function ProgrammerLifeSection() {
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
    <section id="programmer-life" className="section-container" ref={ref}>
      <div className={`transition-all duration-700 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
        <h2 className="text-4xl sm:text-5xl font-bold mb-12 gradient-text text-balance">Dasturchining hayoti</h2>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              Dasturchining hayoti qiziqarli va ba'zan qiyin. Siz har kuni yangi narsalarni o'rganasiz, muammolarni hal
              qilasiz va o'z g'oyalaringizni kodga aylantirasiz.
            </p>
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              Lekin bu faqat kod yozish emas. Bu muammoni hal qilish, ijodiy fikrlash va jamoa bilan ishlashdir.
            </p>
            <ul className="space-y-3">
              {[
                "Har kuni yangi texnologiyalar",
                "Muammolarni hal qilish qobiliyati",
                "Jamoa bilan ishlash",
                "Doimiy o'rganish va rivojlanish",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground/80">
                  <span className="w-2 h-2 bg-accent rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-effect p-8 rounded-xl hover:shadow-lg hover:shadow-accent/30 transition-all duration-300">
            <div
              className="rounded-lg p-6 text-center"
              style={{ background: "linear-gradient(to bottom right, rgba(229, 30, 27, 0.2), rgba(192, 25, 31, 0.2))" }}
            >
              <p className="text-foreground/60 italic mb-4">Meme:</p>
              <p className="text-[10px] font-semibold text-foreground mb-4">
                "кто прочитал  тот гей"
              </p>
              <p className="text-sm text-foreground/50">- Har bir dasturchining </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
