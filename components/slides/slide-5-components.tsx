"use client"

import { useInView } from "react-intersection-observer"
import { useEffect, useRef } from "react"

export function Slide5Components() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })
  const splineRef = useRef<any>(null)

  useEffect(() => {
    if (inView && !window.customElements.get("spline-viewer")) {
      const script = document.createElement("script")
      script.type = "module"
      script.src = "https://unpkg.com/@splinetool/viewer@1.11.4/build/spline-viewer.js"
      document.body.appendChild(script)
    }
  }, [inView])

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-30" />
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        <div className="mb-12">
          <span className="text-sm font-light text-primary uppercase tracking-widest">Por dentro de Manu</span>
          <h2 className="text-6xl md:text-7xl font-light mt-4 mb-8">Tecnología que acompaña</h2>
        </div>

        <div
          className={`transition-all duration-1000 transform ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="w-full rounded-xl border border-border overflow-hidden bg-card flex items-center justify-center" style={{ aspectRatio: "16/9" }}>
            <spline-viewer
              ref={splineRef}
              url="https://prod.spline.design/5A6NNh-mClFiSrIH/scene.splinecode"
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "var(--radius)",
              }}
            ></spline-viewer>
          </div>

          <p className="text-lg text-white font-light mt-8 text-center">
            Una combinación perfecta de hardware y software diseñado para acompañarte
          </p>
        </div>
      </div>
    </section>
  )
}
