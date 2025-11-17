"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Cpu, Mic, Volume2, Battery, Monitor, Zap } from "lucide-react"

const components = [
  {
    icon: Cpu,
    name: "Raspberry Pi",
    description: "El cerebro de Manu. Procesa la IA y gestiona todas las conversaciones con empatía.",
    color: "primary",
  },
  {
    icon: Monitor,
    name: "Arduino + Matriz LED",
    description: "Controla las expresiones faciales de Manu, dándole vida con sonrisas y gestos.",
    color: "accent",
  },
  {
    icon: Mic,
    name: "Micrófono",
    description: "Escucha tu voz y capta matices emocionales para entenderte mejor.",
    color: "primary",
  },
  {
    icon: Volume2,
    name: "Parlante",
    description: "La voz de Manu. Reproduce respuestas claras y amigables que te acompañan.",
    color: "accent",
  },
  {
    icon: Battery,
    name: "Batería Recargable",
    description: "Autonomía total. Manu te acompaña donde lo necesites, sin cables.",
    color: "primary",
  },
  {
    icon: Zap,
    name: "Regulador de Voltaje",
    description: "Protege todos los componentes y asegura un funcionamiento estable.",
    color: "accent",
  },
]

export function ManuComponents() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-50" />

      <div className="absolute top-10 left-10 w-20 h-20 border-t border-l border-primary/20" />
      <div className="absolute bottom-10 right-10 w-20 h-20 border-b border-r border-accent/20" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Por dentro de Manu</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            Cada componente fue elegido para crear una experiencia de acompañamiento única
          </p>
          <p className="text-sm text-accent mt-4">Pasá el cursor sobre cada componente</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {components.map((component, index) => (
            <motion.div
              key={component.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="relative group"
            >
              <motion.div
                animate={{
                  scale: hoveredIndex === index ? 1.02 : 1,
                }}
                transition={{ duration: 0.3, type: "spring" }}
                className="bg-card border border-border rounded-xl p-8 h-full hover:border-primary/50 transition-colors relative overflow-hidden"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredIndex === index ? 0.1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`absolute inset-0 ${component.color === "primary" ? "bg-primary" : "bg-accent"}`}
                />

                <div className="relative z-10">
                  <motion.div
                    animate={{
                      scale: hoveredIndex === index ? 1.1 : 1,
                      rotate: hoveredIndex === index ? 5 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className={`inline-flex items-center justify-center w-16 h-16 ${component.color === "primary" ? "bg-primary" : "bg-accent"} rounded-xl mb-6 shadow-lg`}
                  >
                    <component.icon className="h-8 w-8 text-primary-foreground" />
                  </motion.div>

                  <h3 className="text-xl font-semibold mb-3 text-foreground">{component.name}</h3>

                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: hoveredIndex === index ? "auto" : 0,
                      opacity: hoveredIndex === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-foreground/90 leading-relaxed">{component.description}</p>
                  </motion.div>

                  {hoveredIndex !== index && (
                    <motion.p
                      initial={{ opacity: 1 }}
                      animate={{ opacity: hoveredIndex === index ? 0 : 1 }}
                      className="text-sm text-muted-foreground"
                    >
                      Pasá el cursor para saber más
                    </motion.p>
                  )}
                </div>

                <div
                  className={`absolute top-0 right-0 w-8 h-8 border-t border-r ${component.color === "primary" ? "border-primary/30" : "border-accent/30"}`}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
