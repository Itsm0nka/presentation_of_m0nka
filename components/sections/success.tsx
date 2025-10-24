"use client"

import { useEffect, useRef, useState } from "react"

export function SuccessSection() {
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
    <section id="success" className="section-container" ref={ref}>
      <div className={`transition-all duration-700 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
        <h2 className="text-4xl sm:text-5xl font-bold mb-12 gradient-text text-balance">
          IT dunyosida muvaffaqiyat siri
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "Doimiy o'rganish",
              description: "Texnologiya tez o'zgaradi. Shuning uchun siz ham tez o'rganishingiz kerak.",
            },
            {
              title: "Amaliy tajriba",
              description: "Nazariya muhim, lekin amaliy loyihalar yaratish eng muhimi.",
            },
            {
              title: "Jamoa bilan ishlash",
              description: "Yolg'iz ishlash mumkin, lekin jamoa bilan ishlash ko'proq natija beradi.",
            },
            {
              title: "Muammolarni hal qilish",
              description: "Dasturlash - bu muammolarni hal qilish san'ati. Har kuni yangi muammolar.",
            },
            {
              title: "Networking",
              description: "Boshqa dasturchilarga bog'lanish va ulardan o'rganish muhim.",
            },
            {
              title: "Sabr va qat'iyat",
              description: "Kod birinchi marta ishlash mumkin emas. Sabr qiling va davom eting.",
            },
          ].map((item, i) => (
            <div key={i} className="glass-effect p-6 rounded-xl hover:bg-white/10 transition-all duration-300">
              <h3 className="text-xl font-bold text-accent-neon mb-3">{item.title}</h3>
              <p className="text-foreground/70">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
