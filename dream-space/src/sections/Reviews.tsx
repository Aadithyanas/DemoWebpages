'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Suresh Kumar',
    role: 'Homeowner',
    text: 'Lot of design choices, excellent service and customer support. The team understood our vision perfectly.',
    rating: 5,
  },
  {
    name: 'Anjali Nair',
    role: 'Architect',
    text: 'Highly recommended for quality kitchen interiors. Their modular solutions are both elegant and practical.',
    rating: 5,
  },
  {
    name: 'Rahul V.',
    role: 'Business Owner',
    text: 'Good work, it is my personal experience. They delivered on time and exceeded our expectations in every way.',
    rating: 5,
  },
]

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-matte-black text-white relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-bold uppercase tracking-widest text-sm mb-4"
          >
            Testimonials
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold"
          >
            What Our <span className="text-gradient-gold">Clients</span> Say
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl glass-dark border border-white/10 flex flex-col justify-between hover:border-gold/30 transition-colors group"
            >
              <div>
                <Quote className="text-gold/20 mb-6 group-hover:text-gold/40 transition-colors" size={48} />
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-lg text-white/80 italic mb-8">"{review.text}"</p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold">
                  {review.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-white">{review.name}</h4>
                  <p className="text-white/40 text-sm">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
