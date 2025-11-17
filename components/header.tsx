"use client"

import { useEffect, useState } from "react"
import { LuminaLogo } from "./lumina-logo"

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <LuminaLogo />
        <nav className="flex items-center gap-8">
          <a href="#" className="text-sm font-light text-muted-foreground hover:text-foreground transition">
            Documentación
          </a>
          <button className="px-4 py-2 text-sm font-light rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition">
            Contacto
          </button>
        </nav>
      </div>
    </header>
  )
}
