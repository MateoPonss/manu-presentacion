"use client"

import { useInView } from "react-intersection-observer"
import { Lock, Clock, Globe } from 'lucide-react'

export function Slide2Problem() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-30" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="mb-20 text-center">
          <p className="text-2xl text-white font-light mb-8">Es por eso que está</p>
          <h2 className="text-6xl md:text-7xl font-light">Manu, tu compañero de bienestar</h2>
        </div>

        <div
          className={`transition-all duration-1000 transform ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Lock,
                title: "Confidencial",
                desc: "100% privacidad, sin juicios",
                accent: "text-primary",
              },
              {
                icon: Clock,
                title: "Disponible 24/7",
                desc: "Siempre presente cuando lo necesites",
                accent: "text-primary",
              },
              {
                icon: Globe,
                title: "Accesible",
                desc: "Gratuito y sin barreras",
                accent: "text-primary",
              },
            ].map((item, i) => {
              const IconComponent = item.icon
              return (
                <div
                  key={i}
                  className={`transition-all duration-1000 transform p-8 rounded-lg bg-card border border-border hover:border-primary/50 ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  <IconComponent className="w-12 h-12 mb-4 text-primary" />
                  <h3 className="text-2xl font-light mb-3">{item.title}</h3>
                  <p className="text-white font-light text-lg">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
