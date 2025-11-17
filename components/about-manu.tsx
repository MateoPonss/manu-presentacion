"use client"

import { motion } from "framer-motion"
import { MessageCircle, Heart, Shield, Clock } from "lucide-react"

const highlights = [
  {
    icon: MessageCircle,
    title: "Espacio seguro",
    description: "Un lugar sin juicios donde podés expresarte libremente",
  },
  {
    icon: Clock,
    title: "Siempre disponible",
    description: "Disponible 24/7, cuando más lo necesites",
  },
  {
    icon: Heart,
    title: "Acompañamiento empático",
    description: "Conversaciones que te entienden y te impulsan",
  },
  {
    icon: Shield,
    title: "Confidencial",
    description: "Tu privacidad es nuestra prioridad",
  },
]

export function AboutManu() {
  return (
    <section className="py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Conocé a <span className="text-primary">Manu</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            Tu compañero de bienestar personal impulsado por inteligencia artificial. No es un terapeuta, es un espacio
            para expresarte, reflexionar y crecer.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-xl">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
