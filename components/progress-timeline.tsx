"use client"

import { useEffect, useState } from "react"
import { useHappy } from "@/contexts/happy-context"

const sections = [
  { id: 1, name: "Inicio", label: "Hero" },
  { id: 2, name: "Problema", label: "Problem" },
  { id: 3, name: "Solución", label: "Solution" },
  { id: 4, name: "Manu", label: "What is" },
  { id: 5, name: "Componentes", label: "Components" },
  { id: 6, name: "Capacidades", label: "Capabilities" },
  { id: 7, name: "Límites", label: "Limits" },
  { id: 8, name: "Impacto", label: "Impact" },
  { id: 9, name: "Filosofía", label: "Philosophy" },
  { id: 10, name: "Tech", label: "Tech" },
  { id: 11, name: "Formatos", label: "Formats" },
  { id: 12, name: "Contacto", label: "CTA" },
]

export function ProgressTimeline() {
  const { isHappy } = useHappy()
  const [currentSection, setCurrentSection] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight

      // Calculate which section is in view
      const sectionIndex = Math.floor((scrollY + windowHeight / 2) / windowHeight)
      setCurrentSection(Math.min(sectionIndex, sections.length - 1))
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div
      className={`fixed right-0 top-0 h-screen w-24 flex flex-col items-center justify-center gap-3 pr-4 z-40 py-20 transition-colors duration-500 ${
        isHappy ? "bg-gradient-to-b from-accent/5 via-primary/5 to-accent/5" : "bg-background"
      }`}
    >
      {sections.map((section, index) => (
        <div
          key={section.id}
          className="flex flex-col items-center gap-2 relative group cursor-pointer"
          onClick={() => {
            const element = document.querySelector(`[data-section="${section.id}"]`)
            if (element) element.scrollIntoView({ behavior: "smooth" })
          }}
        >
          <div
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSection
                ? isHappy
                  ? "w-6 h-6 bg-primary scale-125 shadow-lg shadow-primary/50"
                  : "w-4 h-4 bg-primary"
                : isHappy
                  ? "bg-primary/40 hover:bg-primary/60"
                  : "bg-border hover:bg-muted"
            }`}
          />

          {/* Connecting line */}
          {index < sections.length - 1 && (
            <div
              className={`w-0.5 h-6 transition-colors duration-300 ${
                index < currentSection
                  ? isHappy
                    ? "bg-gradient-to-b from-primary to-accent"
                    : "bg-primary"
                  : isHappy
                    ? "bg-primary/20"
                    : "bg-border"
              }`}
            />
          )}

          {/* Tooltip */}
          <div className="absolute -left-24 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs text-muted-foreground whitespace-nowrap bg-card border border-border rounded px-2 py-1">
            {section.name}
          </div>
        </div>
      ))}
    </div>
  )
}
