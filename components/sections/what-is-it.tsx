"use client"

import { useEffect, useRef, useState } from "react"

export function WhatIsITSection() {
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
    <section id="what-is-it" className="section-container" ref={ref}>
      <div className={`transition-all duration-700 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
        <h2 className="text-4xl sm:text-5xl font-bold mb-12 gradient-text text-balance">
          IT nima uchun zamonaviy kasb?
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass-effect p-8 rounded-xl hover:bg-white/10 transition-all duration-300">
            <h3 className="text-2xl font-bold text-white mb-4">Dunyo o'zgarmoqda</h3>
            <p className="text-foreground/80 leading-relaxed">
              Har bir soha raqamli texnologiyalarga bog'liq bo'lib bormoqda. Dasturlash faqat kompyuter mutaxassislari
              uchun emas, balki barcha sohalarda kerak bo'ladi.
            </p>
          </div>

          <div className="glass-effect p-8 rounded-xl hover:bg-white/10 transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4" style={{ color: "#c0191f" }}>
              Kelajak bu IT
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              Sun'iy intellekt, mashinali o'rganish, bulutli texnologiyalar - bu faqat boshlanish. IT sohasida o'rganish
              demak, kelajakka investitsiya qilish demakdir.
            </p>
          </div>

          <div className="glass-effect p-8 rounded-xl hover:bg-white/10 transition-all duration-300">
            <h3 className="text-2xl font-bold text-white mb-4">Yaratish erkinligi</h3>
            <p className="text-foreground/80 leading-relaxed">
              Dasturlash orqali siz o'z g'oyalaringizni haqiqatga aylantirishingiz mumkin. Mobil ilovalar, veb-saytlar,
              o'yinlar - hammasi sizning xayolingizdan boshlanadi.
            </p>
          </div>

          <div className="glass-effect p-8 rounded-xl hover:bg-white/10 transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4" style={{ color: "#c0191f" }}>
              Yaxshi daromad
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              IT mutaxassislari dunyoning eng yaxshi maosh oluvchi kasblaridan biri. Shuningdek, masofaviy ishlash
              imkoniyati ham bor.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
