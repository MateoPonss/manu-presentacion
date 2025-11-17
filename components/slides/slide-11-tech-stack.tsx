"use client"

import { useInView } from "react-intersection-observer"
import { Code2, Cpu, Cloud, Lock } from "lucide-react"

export function Slide11TechStack() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const tech = [
    { icon: Code2, title: "Backend", items: ["Python", "API Gemini", "Procesamiento IA"] },
    { icon: Cpu, title: "Hardware", items: ["Raspberry Pi", "Arduino", "Sensores integrados"] },
    { icon: Cloud, title: "Plataforma", items: ["Web responsive", "App móvil", "Disponible 24/7"] },
    { icon: Lock, title: "Seguridad", items: ["Encriptación", "Privacidad garantizada", "Datos protegidos"] },
  ]

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-30" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto relative z-10 w-full">
        <div className="mb-16">
          <span className="text-sm font-light text-primary uppercase tracking-widest">Arquitectura</span>
          <h2 className="text-5xl font-light mt-4">Tecnología robusta y confiable</h2>
        </div>

        <div
          className={`transition-all duration-1000 transform ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tech.map((section, i) => {
              const IconComponent = section.icon
              return (
                <div
                  key={i}
                  className={`transition-all duration-700 p-8 rounded-lg bg-card border border-border hover:border-primary/50 transform ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <IconComponent className="w-7 h-7 mb-4 text-primary" />
                  <h3 className="text-lg font-light mb-4">{section.title}</h3>
                  <ul className="space-y-2">
                    {section.items.map((item, j) => (
                      <li key={j} className="text-sm text-white font-light flex items-center">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
