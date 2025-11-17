"use client"

import { useInView } from "react-intersection-observer"
import { useHappy } from "@/contexts/happy-context"

export function Slide3Solution() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })
  const { isHappy, setIsHappy } = useHappy()

  return (
    <section
      ref={ref}
      className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden transition-all duration-500"
    >
      <div className="absolute inset-0 tech-grid opacity-30" />
      <div
        className={`absolute top-1/4 right-0 w-96 h-96 rounded-full blur-3xl transition-all duration-500 ${
          isHappy ? "bg-primary/10" : "bg-primary/5"
        }`}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-7xl font-light">Una pequeña acción puede iluminar tu día</h2>
          <p className="text-2xl text-white font-light mt-8 max-w-3xl mx-auto">
            Imagina lo que puede cambiar algo tan simple pero importante como la comunicación
          </p>
        </div>

        <div
          className={`transition-all duration-1000 transform ${
            inView ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="flex flex-col items-center gap-16">
            <div className="w-64 h-64 flex items-center justify-center bg-card border-2 border-border rounded-2xl">
              <div className={`text-9xl transition-all duration-500 transform ${isHappy ? "scale-110" : "scale-100"}`}>
                {isHappy ? "😊" : "😔"}
              </div>
            </div>

            <div className="text-center">
              <p className="text-xl text-white font-light mb-6">
                {isHappy ? "Tu bienestar importa" : "Necesitas expresarte"}
              </p>
              <button
                onClick={() => setIsHappy(!isHappy)}
                className="px-12 py-4 text-xl bg-primary text-primary-foreground rounded-lg font-light hover:bg-primary/90 transition"
              >
                {isHappy ? "Volver" : "Expresar"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
