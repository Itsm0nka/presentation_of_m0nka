"use client"

import { useEffect, useRef, useState } from "react"
import { FaRobot, FaCloud, FaLock, FaChartBar, FaLink, FaMicrochip } from "react-icons/fa"

export function FutureSection() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="future" className="section-container" ref={ref}>
      <div className={`transition-all duration-700 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
        <h2 className="text-4xl sm:text-5xl font-bold mb-12 gradient-text text-balance">Kelajak kasblari</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Sun'iy intellekt",
              description: "AI va mashinali o'rganish dunyosida yangi imkoniyatlar ochilmoqda.",
              icon: <FaRobot className="text-4xl" />,
            },
            {
              title: "Bulutli texnologiyalar",
              description: "Cloud computing barcha kompaniyalarning asosiy infrastrukturasi bo'lib qoldi.",
              icon: <FaCloud className="text-4xl" />,
            },
            {
              title: "Kiberxavfsizlik",
              description: "Raqamli xavfsizlik har kuni muhimroq bo'lib bormoqda.",
              icon: <FaLock className="text-4xl" />,
            },
            {
              title: "Data Science",
              description: "Ma'lumotlarni tahlil qilish va prognozlar qilish yangi kasb.",
              icon: <FaChartBar className="text-4xl" />,
            },
            {
              title: "Blockchain",
              description: "Zanjirli texnologiya moliya va boshqa sohalarda inqilob qilmoqda.",
              icon: <FaLink className="text-4xl " />,
            },
            {
              title: "IoT va Robotika",
              description: "Aqlli qurilmalar va robotlar hayotimizning qismi bo'lib bormoqda.",
              icon: <FaMicrochip className="text-4xl" />,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="glass-effect p-6 rounded-xl hover:bg-white/10 transition-all duration-300 group text-center"
            >
              <div className="mb-4 group-hover:scale-110 transition-transform inline-block">{item.icon}</div>
              <h3 className="text-xl font-bold text-accent-neon mb-2">{item.title}</h3>
              <p className="text-foreground/70">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 glass-effect p-8 rounded-xl text-center">
          <p className="text-xl text-foreground/80 mb-4">
            <span className="text-я font-bold">Meme:</span> "AI sizning ishingizni olib ketadi deb qo'rqayapsiz? Birinchi
            bo'lib AI dan foydalanib, o'zingizni saqlab qoling."
          </p>
        </div>
      </div>
    </section>
  )
}
