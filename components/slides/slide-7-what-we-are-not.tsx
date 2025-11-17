"use client"

import { useInView } from "react-intersection-observer"
import { Hospital, Microscope, Lock, Lightbulb } from "lucide-react"

export function Slide7WhatWeAreNot() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const clarifications = [
    { icon: Hospital, title: "No reemplazamos profesionales", desc: "Somos un complemento valioso" },
    { icon: Microscope, title: "No hacemos diagnósticos", desc: "No somos médico ni psicólogo" },
    { icon: Lock, title: "Tu información es sagrada", desc: "No la vendemos ni compartimos" },
    { icon: Lightbulb, title: "Sin interés económico", desc: "Desarrollo con propósito humano" },
  ]

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-30" />

      <div className="max-w-5xl mx-auto relative z-10 w-full">
        <div className="mb-16">
          <span className="text-sm font-light text-primary uppercase tracking-widest">Seamos claros</span>
          <h2 className="text-5xl font-light mt-4">Qué Manu NO es</h2>
        </div>

        <div
          className={`transition-all duration-1000 transform ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {clarifications.map((item, i) => {
              const IconComponent = item.icon
              return (
                <div
                  key={i}
                  className={`transition-all duration-700 p-6 rounded-lg bg-card border border-border hover:border-accent/50 transform ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <IconComponent className="w-7 h-7 mb-4 text-primary" />
                  <h3 className="text-lg font-light mb-2">{item.title}</h3>
                  <p className="text-sm text-white font-light">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
