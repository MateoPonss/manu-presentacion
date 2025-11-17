"use client"

import { motion } from "framer-motion"
import { Smartphone, Bot, Sparkles, Clock, Lock, Target, MessageCircle, TrendingUp } from "lucide-react"

const features = [
  {
    icon: Clock,
    title: "Disponible 24/7",
    description: "Sin horarios ni citas. Manu está cuando lo necesitás, de día o de noche.",
    color: "primary",
  },
  {
    icon: Lock,
    title: "100% Confidencial",
    description: "Tus conversaciones son privadas. Un espacio seguro sin juicios ni exposición.",
    color: "accent",
  },
  {
    icon: Sparkles,
    title: "Personalizable",
    description: "Ajustá el tono, rol y personalidad de Manu según tus preferencias únicas.",
    color: "primary",
  },
  {
    icon: MessageCircle,
    title: "Conversación Natural",
    description: "IA avanzada que entiende tus emociones y responde con empatía genuina.",
    color: "accent",
  },
  {
    icon: Target,
    title: "Metas Personales",
    description: "Te ayuda a establecer y seguir pequeñas metas que mejoran tu bienestar.",
    color: "primary",
  },
  {
    icon: TrendingUp,
    title: "Puente a Profesionales",
    description: "Te guía hacia ayuda especializada cuando la situación lo requiere.",
    color: "accent",
  },
  {
    icon: Smartphone,
    title: "Multiplataforma",
    description: "Accedé desde web, móvil o interactuá con el robot físico.",
    color: "primary",
  },
  {
    icon: Bot,
    title: "Siempre Gratis",
    description: "La versión digital es completamente gratuita. Sin barreras económicas.",
    color: "accent",
  },
]

export function Features() {
  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-30" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Diseñado para vos</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            Cada característica pensada para brindarte el mejor acompañamiento posible
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-card border border-border rounded-xl p-6 shadow-lg hover:shadow-2xl hover:border-primary/50 transition-all group relative overflow-hidden"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className={`inline-flex items-center justify-center w-14 h-14 ${feature.color === "primary" ? "bg-primary" : "bg-accent"} rounded-xl mb-4 shadow-lg`}
              >
                <feature.icon className="h-7 w-7 text-white" />
              </motion.div>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>

              <div
                className={`absolute bottom-0 right-0 w-8 h-8 border-b border-r ${feature.color === "primary" ? "border-primary/20" : "border-accent/20"}`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
