"use client"

import { useInView } from "react-intersection-observer"
import { Zap, Eye, Heart } from "lucide-react"

export function Slide9Philosophy() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-30" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <div
          className={`transition-all duration-1000 transform ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-5xl md:text-6xl font-light mb-8">"La mayor riqueza es el bienestar personal"</h2>
          <p className="text-xl text-white font-light max-w-2xl mx-auto leading-relaxed mb-12">
            Lúmina Labs nace de la convicción de que la tecnología puede ser un vehículo para el cambio social y
            personal, capaz de iluminar vidas.
          </p>

          <div className="space-y-6">
            <div className="flex items-start justify-center gap-4">
              <Zap className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div className="text-left">
                <h3 className="text-sm font-light text-primary uppercase tracking-widest mb-2">Misión</h3>
                <p className="font-light text-white">
                  Brindar un espacio accesible, seguro y confidencial para la autoexpresión
                </p>
              </div>
            </div>
            <div className="flex items-start justify-center gap-4">
              <Eye className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div className="text-left">
                <h3 className="text-sm font-light text-primary uppercase tracking-widest mb-2">Visión</h3>
                <p className="font-light text-white">
                  Ser la herramienta de referencia en la región para el acompañamiento emocional
                </p>
              </div>
            </div>
            <div className="flex items-start justify-center gap-4">
              <Heart className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div className="text-left">
                <h3 className="text-sm font-light text-primary uppercase tracking-widest mb-2">Valores</h3>
                <p className="font-light text-white">
                  Confidencialidad, empatía, accesibilidad, autonomía e innovación ética
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
