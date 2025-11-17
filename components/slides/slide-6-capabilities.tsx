"use client"

import { useInView } from "react-intersection-observer"
import { MessageCircle, Heart, Target, Smartphone, Zap, Settings } from "lucide-react"

export function Slide6Capabilities() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const capabilities = [
    { icon: MessageCircle, text: "Conversación adaptativa 24/7" },
    { icon: Heart, text: "Detección de emociones" },
    { icon: Target, text: "Metas personalizadas" },
    { icon: Smartphone, text: "Disponible web y móvil" },
    { icon: Zap, text: "Robot físico interactivo" },
    { icon: Settings, text: "Configuración flexible" },
  ]

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-30" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto relative z-10 w-full">
        <div className="mb-16">
          <span className="text-sm font-light text-primary uppercase tracking-widest">Capacidades</span>
          <h2 className="text-5xl font-light mt-4">Lo que Manu puede hacer</h2>
        </div>

        <div
          className={`transition-all duration-1000 transform ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capabilities.map((cap, i) => {
              const IconComponent = cap.icon
              return (
                <div
                  key={i}
                  className={`flex items-center gap-4 p-5 rounded-lg bg-card border border-border transition-all duration-500 transform hover:border-primary/50 ${
                    inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                  }`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <IconComponent className="w-5 h-5 flex-shrink-0 text-primary" />
                  <span className="font-light text-white">{cap.text}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
