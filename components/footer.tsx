"use client"

import { useInView } from "react-intersection-observer"

export function Footer() {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true })

  return (
    <footer
      ref={ref}
      className={`py-12 px-6 border-t border-border relative overflow-hidden transition-all duration-1000 transform ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="absolute inset-0 tech-grid opacity-20" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h3 className="text-xl font-light mb-2 text-primary">Lúmina Labs</h3>
            <p className="text-sm text-white font-light">Innovación con propósito humano</p>
          </div>

          <div className="text-sm text-white font-light mt-6 md:mt-0">
            <p>E.E.S.T N°1 - Baradero</p>
            <p className="text-accent mt-1">Hecho por alumnos, con cariño y para el mundo</p>
          </div>
        </div>

        <div className="pt-6 border-t border-border">
          <p className="text-xs text-white font-light text-center">© 2025 Lúmina Labs. Manu - Robot de AutoAyuda.</p>
        </div>
      </div>
    </footer>
  )
}
