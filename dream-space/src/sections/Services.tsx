'use client'

import { motion } from 'framer-motion'
import { Home, Hammer, Pen, Layout, Sofa, HardHat } from 'lucide-react'

const services = [
  {
    title: 'Luxury Home Construction',
    desc: 'High-end architectural construction with premium materials and finishes.',
    icon: HardHat,
    gradient: 'from-gold/20 to-transparent',
  },
  {
    title: 'Modular Kitchen Design',
    desc: 'Modern, ergonomic kitchen solutions that blend style with functionality.',
    icon: Layout,
    gradient: 'from-silver/20 to-transparent',
  },
  {
    title: 'Interior Design',
    desc: 'Bespoke interior concepts tailored to your lifestyle and preferences.',
    icon: Pen,
    gradient: 'from-champagne/40 to-transparent',
  },
  {
    title: 'Space Planning',
    desc: 'Expert optimization of layouts for maximum flow and efficiency.',
    icon: Home,
    gradient: 'from-gold/20 to-transparent',
  },
  {
    title: 'Custom Furniture',
    desc: 'Handcrafted pieces designed specifically for your unique space.',
    icon: Sofa,
    gradient: 'from-silver/20 to-transparent',
  },
  {
    title: 'Renovation Works',
    desc: 'Transforming existing spaces into modern masterpieces.',
    icon: Hammer,
    gradient: 'from-champagne/40 to-transparent',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-matte-black text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-champagne/5 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-bold uppercase tracking-widest text-sm mb-4"
          >
            What We Do
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold"
          >
            Our Premium <span className="text-gradient-gold">Services</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className={`p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm group hover:border-gold/50 transition-all duration-500 relative overflow-hidden`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-matte-black transition-colors duration-500">
                  <service.icon size={32} className="text-gold group-hover:text-inherit" />
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-gold transition-colors">{service.title}</h3>
                <p className="text-white/60 group-hover:text-white/80 transition-colors leading-relaxed">
                  {service.desc}
                </p>
                
                <div className="mt-8 flex items-center gap-2 text-gold font-bold text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-4 group-hover:translate-x-0">
                  Read More <span>→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
