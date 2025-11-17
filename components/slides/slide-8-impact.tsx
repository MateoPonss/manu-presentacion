"use client"

import { useInView } from "react-intersection-observer"
import { Globe, Gift, Clock } from "lucide-react"

export function Slide8Impact() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-30" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto relative z-10 w-full">
        <div className="text-center mb-16">
          <span className="text-sm font-light text-primary uppercase tracking-widest">Nuestro compromiso</span>
          <h2 className="text-5xl font-light mt-4 mb-8">Democratizar el acceso al bienestar</h2>
          <p className="text-lg text-white font-light max-w-2xl mx-auto">
            Manu no reemplaza a profesionales. Es un primer paso accesible hacia el autocuidado y la expresión
            emocional, disponible para todos sin barreras económicas ni geográficas.
          </p>
        </div>

        <div
          className={`transition-all duration-1000 transform ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: "Accesible", icon: Globe },
              { label: "Gratuito", icon: Gift },
              { label: "Disponible 24/7", icon: Clock },
            ].map((item, i) => {
              const IconComponent = item.icon
              return (
                <div
                  key={i}
                  className="p-8 rounded-lg bg-card border border-border text-center hover:border-primary/50 transition-colors"
                >
                  <IconComponent className="w-6 h-6 mx-auto mb-3 text-primary" />
                  <p className="text-white font-light text-lg">{item.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
