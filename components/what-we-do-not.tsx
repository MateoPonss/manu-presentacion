"use client"

import { motion } from "framer-motion"
import { Shield, Heart, Users, AlertCircle } from "lucide-react"

const clarifications = [
  {
    icon: Shield,
    title: "No reemplazamos profesionales",
    description:
      "Manu no es un terapeuta ni psicólogo. Es un compañero de apoyo que te guía hacia ayuda especializada cuando es necesario.",
    color: "primary",
  },
  {
    icon: Heart,
    title: "No diagnosticamos",
    description:
      "No ofrecemos diagnósticos médicos ni tratamientos. Somos un espacio de expresión y acompañamiento emocional.",
    color: "accent",
  },
  {
    icon: Users,
    title: "No sustituimos vínculos humanos",
    description:
      "Manu complementa tus relaciones, no las reemplaza. El apoyo de amigos, familia y profesionales sigue siendo fundamental.",
    color: "primary",
  },
  {
    icon: AlertCircle,
    title: "Reconocemos nuestros límites",
    description:
      "Cuando detectamos situaciones que requieren intervención profesional, te alentamos activamente a buscar ayuda especializada.",
    color: "accent",
  },
]

export function WhatWeDoNot() {
  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-30" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Seamos claros</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            Es importante que sepas qué NO hacemos. La transparencia es parte de nuestro compromiso con vos.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {clarifications.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-card border border-border rounded-xl p-8 shadow-lg hover:shadow-xl hover:border-primary/50 transition-all relative overflow-hidden"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div
                    className={`w-14 h-14 ${item.color === "primary" ? "bg-primary/20" : "bg-accent/20"} rounded-xl flex items-center justify-center`}
                  >
                    <item.icon className={`h-7 w-7 ${item.color === "primary" ? "text-primary" : "text-accent"}`} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>

              <div
                className={`absolute top-0 left-0 w-8 h-8 border-t border-l ${item.color === "primary" ? "border-primary/20" : "border-accent/20"}`}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-card border-2 border-primary/30 rounded-xl p-8 max-w-3xl mx-auto relative overflow-hidden">
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-primary/20" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-accent/20" />
            <p className="text-lg leading-relaxed relative z-10">
              <span className="font-semibold text-primary">Nuestro rol es ser un puente:</span> un espacio seguro para
              expresarte y un primer paso hacia el bienestar, siempre respetando la importancia del apoyo profesional
              cuando se necesita.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
