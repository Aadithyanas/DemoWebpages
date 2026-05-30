'use client'

import { motion } from 'framer-motion'
import { Check, Star } from 'lucide-react'

const stats = [
  { label: 'Projects Completed', value: '150+' },
  { label: 'Happy Clients', value: '120+' },
  { label: 'Years Experience', value: '12+' },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-soft-white dark:bg-matte-black transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-champagne rounded-2xl overflow-hidden relative group">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6199f7a009?q=80&w=2070&auto=format&fit=crop"
                alt="Luxury Interior"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black/60 to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="text-gold fill-gold" size={20} />
                  <span className="text-white font-bold text-lg">4.9 Rating</span>
                </div>
                <p className="text-white/80 text-sm">61+ Google Reviews from satisfied homeowners in Trivandrum.</p>
              </div>
            </div>
            
            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 hidden md:block bg-gold p-6 rounded-2xl shadow-2xl z-10"
            >
              <div className="text-matte-black font-bold text-3xl">100%</div>
              <div className="text-matte-black/70 text-sm font-medium">Quality Guaranteed</div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="text-gold font-bold uppercase tracking-widest text-sm mb-4">Since 2012</h4>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                DREAM SPACE HOMES <br />
                <span className="text-gold">& INTERIORS</span>
              </h2>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Located at Maruthankuzhy Junction, PTP Road, Thiruvananthapuram, we specialize in creating 
                high-end residential spaces that blend modern aesthetics with functional luxury. 
                Our team of expert architects and designers work tirelessly to bring your dream home to life.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Premium Construction', 'Custom Interior Design', 'Smart Home Integration', 'Sustainable Materials'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <Check className="text-gold" size={20} />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gold/20">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="text-3xl md:text-4xl font-bold text-gold mb-1">{stat.value}</div>
                  <div className="text-xs md:text-sm text-foreground/60 uppercase tracking-wider">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
