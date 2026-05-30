'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const projects = [
  {
    title: 'Modern Minimalist Villa',
    category: 'Architecture',
    image: 'https://images.unsplash.com/photo-1600585154340-be6199f7a009?q=80&w=2070&auto=format&fit=crop',
    size: 'large',
  },
  {
    title: 'Golden Aura Living Room',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop',
    size: 'small',
  },
  {
    title: 'Bespoke Modular Kitchen',
    category: 'Kitchen',
    image: 'https://images.unsplash.com/photo-1556911223-e250e338d17c?q=80&w=2070&auto=format&fit=crop',
    size: 'small',
  },
  {
    title: 'Luxury Penthouse Suite',
    category: 'Full Reno',
    image: 'https://images.unsplash.com/photo-1600607687940-4e524cb35097?q=80&w=2070&auto=format&fit=crop',
    size: 'medium',
  },
  {
    title: 'Elegant Master Bedroom',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1616594111702-6014494164aa?q=80&w=2070&auto=format&fit=crop',
    size: 'medium',
  },
]

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-24 bg-soft-white dark:bg-matte-black transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h4
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-gold font-bold uppercase tracking-widest text-sm mb-4"
            >
              Portfolio
            </motion.h4>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold"
            >
              Masterpieces of <span className="text-gold">Luxury</span>
            </motion.h2>
          </div>
          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="group flex items-center gap-2 text-lg font-bold border-b-2 border-gold pb-1 hover:text-gold transition-colors"
          >
            View All Projects
            <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "relative rounded-3xl overflow-hidden group cursor-none",
                project.size === 'large' ? 'md:col-span-2 md:row-span-2' : 
                project.size === 'medium' ? 'md:row-span-2' : ''
              )}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              
              <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-gold font-bold text-sm uppercase tracking-widest mb-2 block">{project.category}</span>
                <h3 className="text-white text-2xl font-bold">{project.title}</h3>
                
                <div className="mt-4 overflow-hidden h-0 group-hover:h-8 transition-all duration-500">
                  <button className="text-white/80 flex items-center gap-2 text-sm font-medium">
                    Discover More <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

