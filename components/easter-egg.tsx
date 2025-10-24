"use client"

import { useState } from "react"

export function EasterEgg() {
  const [clickCount, setClickCount] = useState(0)
  const [showEasterEgg, setShowEasterEgg] = useState(false)

  const handleITClick = () => {
    setClickCount((prev) => prev + 1)

    if (clickCount + 1 === 3) {
      setShowEasterEgg(true)
      setClickCount(0)
      setTimeout(() => setShowEasterEgg(false), 4000)
    }
  }

  return (
    <>
      <span onClick={handleITClick} className="cursor-pointer hover:text-accent transition-colors">
        IT
      </span>

      {showEasterEgg && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="animate-bounce text-6xl">🎉</div>
          <div className="absolute text-center animate-fade-in">
            <p className="text-3xl font-bold gradient-text mb-4">Tabriklaymiz!</p>
            <p className="text-xl text-foreground/80">Siz IT dunyosining haqiqiy fani ekanligingizni isbotladingiz!</p>
          </div>
        </div>
      )}
    </>
  )
}
