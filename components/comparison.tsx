"use client"

import { motion } from "framer-motion"
import { Check, X, Sparkles } from "lucide-react"

const comparisons = [
  {
    category: "Apoyo Profesional",
    manu: { text: "Complementa y guía hacia profesionales", available: true },
    description: "Manu te acompaña y te orienta cuando necesitás ayuda especializada",
  },
  {
    category: "Disponibilidad",
    manu: { text: "24/7, sin citas ni esperas", available: true },
    description: "Siempre presente cuando lo necesitás",
  },
  {
    category: "Costo",
    manu: { text: "Gratis (versión web/móvil)", available: true },
    description: "Accesible para todos, sin barreras económicas",
  },
  {
    category: "Confidencialidad",
    manu: { text: "100% privado y sin juicios", available: true },
    description: "Un espacio seguro para expresarte libremente",
  },
  {
    category: "Personalización",
    manu: { text: "Adaptable a tu estilo", available: true },
    description: "Ajustá el tono, rol y personalidad según tus preferencias",
  },
  {
    category: "Diagnóstico médico",
    manu: { text: "No diagnostica (te guía a profesionales)", available: false },
    description: "Reconocemos nuestros límites y te orientamos",
  },
]

export function Comparison() {
  return (
    <section className="py-32 px-4 bg-secondary/20">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">¿Qué hace único a Manu?</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            Una alternativa accesible que complementa otras formas de apoyo
          </p>
        </motion.div>

        <div className="space-y-4">
          {comparisons.map((item, index) => (
            <motion.div
              key={item.category}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, x: 10 }}
              className="bg-card border-2 border-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all group"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 pt-1">
                  {item.manu.available ? (
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Check className="h-6 w-6 text-primary" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <X className="h-6 w-6 text-accent" />
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">{item.category}</h3>
                  <p className="text-muted-foreground mb-2">{item.manu.text}</p>
                  <p className="text-sm text-muted-foreground/80 italic">{item.description}</p>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="flex-shrink-0"
                >
                  <Sparkles className="h-5 w-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary to-accent text-white rounded-2xl p-8 shadow-2xl">
            <p className="text-xl font-semibold mb-2">La mayor riqueza es el bienestar personal</p>
            <p className="text-white/90">Y Manu está acá para acompañarte en ese camino</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
