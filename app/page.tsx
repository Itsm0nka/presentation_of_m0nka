"use client"

import { Preloader } from "@/components/preloader"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/sections/hero"
import { WhatIsITSection } from "@/components/sections/what-is-it"
import { ProgrammerLifeSection } from "@/components/sections/programmer-life"
import { MemeGallerySection } from "@/components/sections/meme-gallery"
import { FutureSection } from "@/components/sections/future"
import { SuccessSection } from "@/components/sections/success"
import { ResourcesSection } from "@/components/sections/resources"
import { QuotesSection } from "@/components/sections/quotes"
import { ContactSection } from "@/components/sections/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Preloader />
      <Navigation />
      <main className="pt-16">
        <HeroSection />
        <WhatIsITSection />
        <ProgrammerLifeSection />
        <MemeGallerySection />
        <FutureSection />
        <SuccessSection />
        <ResourcesSection />
        <QuotesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
