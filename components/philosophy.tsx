"use client"

import { motion } from "framer-motion"

export function Philosophy() {
  return (
    <section className="py-32 px-4">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">Nuestra filosofía</h2>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-12 border border-primary/20"
            >
              <p className="text-2xl md:text-3xl font-semibold text-primary mb-4">
                "La mayor riqueza es el bienestar personal"
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground text-balance leading-relaxed"
            >
              En Lúmina Labs creemos que la tecnología puede ser una fuerza para el cambio social y personal. Nuestro
              propósito es iluminar el camino hacia el bienestar, rompiendo los tabúes que rodean la conversación sobre
              cómo nos sentimos.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-lg md:text-xl text-muted-foreground text-balance leading-relaxed"
            >
              Manu no reemplaza la ayuda profesional. Es un primer paso, un compañero que te acompaña y te impulsa a
              buscar el apoyo que necesites cuando lo necesites.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
