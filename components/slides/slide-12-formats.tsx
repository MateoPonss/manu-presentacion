"use client"

import { useInView } from "react-intersection-observer"
import { Smartphone, Bot } from "lucide-react"

export function Slide12Formats() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-30" />

      <div className="max-w-5xl mx-auto relative z-10 w-full">
        <div className="mb-16 text-center">
          <span className="text-sm font-light text-primary uppercase tracking-widest">Disponibilidad</span>
          <h2 className="text-5xl font-light mt-4">Manu en múltiples formatos</h2>
          <p className="text-lg text-white font-light mt-6 max-w-2xl mx-auto">
            Elige la forma de interacción que mejor se adapte a ti
          </p>
        </div>

        <div
          className={`transition-all duration-1000 transform ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Web/App */}
            <div className="p-8 rounded-lg bg-card border border-border">
              <Smartphone className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-2xl font-light mb-4">Web & Móvil</h3>
              <ul className="space-y-3">
                <li className="text-white font-light text-sm flex items-start">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3 mt-1.5 flex-shrink-0" />
                  <span>Acceso desde cualquier dispositivo</span>
                </li>
                <li className="text-white font-light text-sm flex items-start">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3 mt-1.5 flex-shrink-0" />
                  <span>Interfaz intuitiva y responsive</span>
                </li>
                <li className="text-white font-light text-sm flex items-start">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3 mt-1.5 flex-shrink-0" />
                  <span>Disponible 24/7 sin instalación</span>
                </li>
                <li className="text-white font-light text-sm flex items-start">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3 mt-1.5 flex-shrink-0" />
                  <span>Completamente gratuito</span>
                </li>
              </ul>
            </div>

            {/* Robot */}
            <div className="p-8 rounded-lg bg-card border border-border">
              <Bot className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-2xl font-light mb-4">Robot Físico</h3>
              <ul className="space-y-3">
                <li className="text-white font-light text-sm flex items-start">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3 mt-1.5 flex-shrink-0" />
                  <span>Presencia física tangible</span>
                </li>
                <li className="text-white font-light text-sm flex items-start">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3 mt-1.5 flex-shrink-0" />
                  <span>Expresiones visuales en pantalla LED</span>
                </li>
                <li className="text-white font-light text-sm flex items-start">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3 mt-1.5 flex-shrink-0" />
                  <span>Interacción por voz natural</span>
                </li>
                <li className="text-white font-light text-sm flex items-start">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3 mt-1.5 flex-shrink-0" />
                  <span>Conexión directa a la versión web</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
