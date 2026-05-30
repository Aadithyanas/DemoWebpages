'use client'

import { motion } from 'framer-motion'
import { Camera, Briefcase, Globe, Mail, ArrowUp } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-matte-black text-white pt-24 pb-12 border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-8">
              <span className="text-3xl font-bold tracking-tighter">
                DREAM <span className="text-gold">SPACE</span>
              </span>
            </Link>
            <p className="text-white/40 text-lg max-w-sm mb-8 leading-relaxed">
              Redefining luxury living through innovative design and exceptional craftsmanship in Thiruvananthapuram.
            </p>
            <div className="flex gap-4">
              {[Camera, Briefcase, Globe, Mail].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, color: '#D4AF37' }}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 transition-colors hover:border-gold/50"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Services', 'Projects', 'Reviews', 'Contact'].map((link) => (
                <li key={link}>
                  <Link href={`#${link.toLowerCase()}`} className="text-white/40 hover:text-gold transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-8">Services</h4>
            <ul className="space-y-4">
              {['Home Construction', 'Interior Design', 'Modular Kitchen', 'Custom Furniture', 'Space Planning'].map((service) => (
                <li key={service}>
                  <a href="#" className="text-white/40 hover:text-gold transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/20 text-sm">
            © {new Date().getFullYear()} Dream Space Homes and Interiors. All rights reserved.
          </p>
          
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-gold font-bold uppercase tracking-widest text-xs"
          >
            Back to Top
            <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center group-hover:bg-gold group-hover:text-matte-black transition-all">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  )
}
