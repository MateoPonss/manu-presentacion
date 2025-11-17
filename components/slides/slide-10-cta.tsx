"use client"

import { useInView } from "react-intersection-observer"

export function Slide10CTA() {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true })

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-30" />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <div
          className={`transition-all duration-1000 transform ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-5xl md:text-6xl font-light mb-6">Tu bienestar importa</h2>
          <p className="text-lg text-white font-light mb-12 max-w-2xl mx-auto">
            Pequeñas acciones pueden iluminar tu día. Imagina lo que puede cambiarte algo tan importante como la
            comunicación.
          </p>

          <div className="flex justify-center gap-4">
            <button className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-light hover:bg-primary/90 transition text-lg">
              ¡Muchas gracias por ver!
            </button>
          </div>

          <div className="mt-20 pt-20 border-t border-border">
            <p className="text-sm text-white font-light">
              Lúmina Labs · Feria Provincial 2025 · EEST N°1 "Batalla de la Vuelta de Obligado"
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
