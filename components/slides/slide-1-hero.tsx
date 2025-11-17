"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export function Slide1Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-50" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto relative z-10 text-center">
        <div
          className={`transition-all duration-1000 transform mb-8 flex justify-center ${
            visible ? "opacity-100 scale-100" : "opacity-0 scale-75"
          }`}
        >
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/manu_azul-N7JLe8rphBCGdL6dcBhLNhyyL5t4oS.png"
            alt="Manu"
            className="w-32 h-32 object-contain"
          />
        </div>

        <div
          className={`transition-all duration-1000 transform ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="text-7xl md:text-8xl font-light mb-8 tracking-tight">
            Muchas personas enfrentan
            <br />
            <span className="text-primary">la soledad en silencio</span>
          </h1>
        </div>

        <div
          className={`transition-all duration-1000 delay-300 transform ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-2xl text-white font-light mb-12 max-w-3xl mx-auto leading-relaxed">
            Sin un espacio seguro, con prejuicios. Sin ayuda cercana.
          </p>
        </div>

        <div
          className={`transition-all duration-1000 delay-600 transform ${
            visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="flex justify-center gap-6">
            <button className="px-10 py-4 text-lg bg-primary text-primary-foreground rounded-lg font-light hover:bg-primary/90 transition">
              Conoce más
            </button>
            <button className="px-10 py-4 text-lg border border-border rounded-lg font-light hover:bg-card transition">
              Documentación
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
