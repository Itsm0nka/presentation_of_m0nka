import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ThemeToggle } from "@/components/theme-toggle"
import { CursorEffect } from "@/components/cursor-effect"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Zamonaviy kasblar - IT va raqamli dunyo",
  description: "Bugun o'rgan, ertaga o'zgartir. Zamonaviy IT kasblar haqida.",
    generator: 'XeoxLab'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body className={`${inter.className} bg-background text-foreground`}>
        {children}
        <ThemeToggle />
        <CursorEffect />
      </body>
    </html>
  )
}
