"use client"

import { MiniNav } from "@/components/mini-nav"
import { Slide1Hero } from "@/components/slides/slide-1-hero"
import { Slide2Problem } from "@/components/slides/slide-2-problem"
import { Slide3Solution } from "@/components/slides/slide-3-solution"
import { Slide4WhatIsManu } from "@/components/slides/slide-4-what-is-manu"
import { Slide5Components } from "@/components/slides/slide-5-components"
import { Slide6Capabilities } from "@/components/slides/slide-6-capabilities"
import { Slide7WhatWeAreNot } from "@/components/slides/slide-7-what-we-are-not"
import { Slide8Impact } from "@/components/slides/slide-8-impact"
import { Slide9Philosophy } from "@/components/slides/slide-9-philosophy"
import { Slide11TechStack } from "@/components/slides/slide-11-tech-stack"
import { Slide12Formats } from "@/components/slides/slide-12-formats"
import { Slide10CTA } from "@/components/slides/slide-10-cta"
import { Footer } from "@/components/footer"
import { HappyProvider } from "@/contexts/happy-context"
import { ProgressTimeline } from "@/components/progress-timeline"
import { ChatSimulation } from "@/components/chat-simulation"
import { useEffect } from "react"
import { subscribeToHappyMode } from "@/contexts/happy-context"

export default function Home() {
  useEffect(() => {
    const unsubscribe = subscribeToHappyMode((isHappy) => {
      if (isHappy) {
        document.documentElement.classList.add("happy-mode")
        document.body.style.backgroundColor = "#1a3a5a"
      } else {
        document.documentElement.classList.remove("happy-mode")
        document.body.style.backgroundColor = "#0a1428"
      }
    })
    return () => unsubscribe()
  }, [])

  return (
    <HappyProvider>
      <main className="min-h-screen bg-background">
        <MiniNav />
        <ProgressTimeline />
        <div data-section="1">
          <Slide1Hero />
        </div>
        <div data-section="2">
          <Slide2Problem />
        </div>
        <div data-section="3">
          <Slide3Solution />
        </div>
        <ChatSimulation />
        <div data-section="4">
          <Slide4WhatIsManu />
        </div>
        <div data-section="5">
          <Slide5Components />
        </div>
        <div data-section="6">
          <Slide6Capabilities />
        </div>
        <div data-section="7">
          <Slide7WhatWeAreNot />
        </div>
        <div data-section="8">
          <Slide8Impact />
        </div>
        <div data-section="9">
          <Slide9Philosophy />
        </div>
        <div data-section="10">
          <Slide11TechStack />
        </div>
        <div data-section="11">
          <Slide12Formats />
        </div>
        <div data-section="12">
          <Slide10CTA />
        </div>
        <Footer />
      </main>
    </HappyProvider>
  )
}
