"use client"

import { useInView } from "react-intersection-observer"
import { MessageCircle, Sprout, Lock, Users } from 'lucide-react'

export function Slide4WhatIsManu() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const features = [
    {
      icon: MessageCircle,
      title: "Conversación Natural",
      desc: "IA que entiende tus emociones y responde con empatía",
    },
    {
      icon: Sprout,
      title: "Acompañamiento Diario",
      desc: "Establece metas y desarrolla hábitos saludables",
    },
    {
      icon: Lock,
      title: "Completamente Privado",
      desc: "Sin juicios, confidencial, solo para ti",
    },
    {
      icon: Users,
      title: "Puente a Profesionales",
      desc: "Te guía hacia ayuda especializada cuando la necesitas",
    },
  ]

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-30" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        <div className="mb-16">
          <span className="text-lg font-light text-primary uppercase tracking-widest">Cómo funciona</span>
          <h2 className="text-6xl md:text-7xl font-light mt-4">Manu es más que un chatbot</h2>
        </div>

        <div
          className={`transition-all duration-1000 transform ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, i) => {
              const IconComponent = feature.icon
              return (
                <div
                  key={i}
                  className={`transition-all duration-1000 transform p-8 rounded-lg bg-card border border-border hover:border-primary/50 ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <IconComponent className="w-10 h-10 mb-4 text-primary" />
                  <h3 className="text-2xl font-light mb-3">{feature.title}</h3>
                  <p className="text-white font-light text-lg">{feature.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
