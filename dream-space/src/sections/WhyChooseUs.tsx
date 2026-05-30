'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, Zap, Heart, Clock, Award, Users } from 'lucide-react'

const reasons = [
  {
    title: 'Premium Quality',
    desc: 'We use only the finest materials sourced from global leaders in construction and design.',
    icon: ShieldCheck,
  },
  {
    title: 'Modern Approach',
    desc: 'Our designs integrate the latest smart home technologies and sustainable practices.',
    icon: Zap,
  },
  {
    title: 'Customer Satisfaction',
    desc: 'With a 4.9 rating, we prioritize your happiness and peace of mind above all else.',
    icon: Heart,
  },
  {
    title: 'On-Time Delivery',
    desc: 'We respect your time. Our project management ensures strictly followed timelines.',
    icon: Clock,
  },
  {
    title: 'Expert Craftsmanship',
    desc: 'Our artisans and technicians are masters of their trade with decades of experience.',
    icon: Award,
  },
  {
    title: 'Personalized Service',
    desc: 'Every project is unique. We provide dedicated support from concept to completion.',
    icon: Users,
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-soft-white dark:bg-matte-black transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <motion.h4
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-gold font-bold uppercase tracking-widest text-sm mb-4"
            >
              Why Choose Us
            </motion.h4>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-12"
            >
              Experience the <span className="text-gold">Difference</span> of Excellence
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
              {reasons.map((reason, i) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold">
                    <reason.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">{reason.title}</h3>
                    <p className="text-foreground/60 text-sm leading-relaxed">{reason.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 relative"
          >
            <div className="aspect-square bg-champagne rounded-[40px] overflow-hidden rotate-3 hover:rotate-0 transition-transform duration-700">
              <img
                src="https://images.unsplash.com/photo-1600607687940-4e524cb35097?q=80&w=2070&auto=format&fit=crop"
                alt="Construction Quality"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-8 -left-8 w-48 h-48 border-8 border-gold rounded-full opacity-20" />
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-gold rounded-full blur-3xl opacity-20" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
