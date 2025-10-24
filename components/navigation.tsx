"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import Image from "next/image"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { label: "Bosh sahifa", href: "#home" },
    { label: "IT nima?", href: "#what-is-it" },
    { label: "Dasturchining hayoti", href: "#programmer-life" },
    { label: "Kelajak", href: "#future" },
    { label: "Muvaffaqiyat", href: "#success" },
    { label: "Resurslar", href: "#resources" },
    { label: "Aloqa", href: "#contact" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 glass-effect border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
          <Link href="/" className="text-2xl font-bold gradient-text ">
            XeoxLab 
          </Link>
          <Image src="./logo.svg" alt="logo__XeoxLab" width={25} height={50} className="animate-[spin_6s_linear_infinite]"/>
</div>
          {/* Desktop menu */}
          <div className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-foreground/80 hover:text-accent transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 animate-slide-up">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block px-4 py-2 text-foreground/80 hover:text-accent hover:bg-white/5 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
