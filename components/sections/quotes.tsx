"use client"

import { useEffect, useRef, useState } from "react"

export function QuotesSection() {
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

  const quotes = [
    {
      text: "Yangilik — bu tafakkur erkinligidan tug'iladi.",
      author: "Steve Jobs",
    },
    {
      text: "Kod yozish san'at emas, bu muammolarni hal qilish san'atidir.",
      author: "Donald Knuth",
    },
    {
      text: "Eng yaxshi kod — bu o'qilishi oson kod.",
      author: "Robert Martin",
    },
    {
      text: "Dasturlash — bu kompyuterga o'rgatish emas, balki o'zingizga o'rgatishdir.",
      author: "Donald Knuth",
    },
  ]

  return (
    <section id="quotes" className="section-container" ref={ref}>
      <div className={`transition-all duration-700 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
        <h2 className="text-4xl sm:text-5xl font-bold mb-12 gradient-text text-balance">Iqtiboslar</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {quotes.map((quote, i) => (
            <div
              key={i}
              className="glass-effect p-8 rounded-xl border-l-4 border-accent transition-colors duration-300"
              onMouseEnter={(e) => (e.currentTarget.style.borderLeftColor = "#c0191f")}
              onMouseLeave={(e) => (e.currentTarget.style.borderLeftColor = "#e51e1b")}
            >
              <p className="text-lg text-foreground/80 mb-4 italic">"{quote.text}"</p>
              <p className="text- font-semibold">— {quote.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
