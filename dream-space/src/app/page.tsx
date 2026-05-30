'use client'

import Hero from '@/sections/Hero'
import About from '@/sections/About'
import Services from '@/sections/Services'
import FeaturedProjects from '@/sections/FeaturedProjects'
import Reviews from '@/sections/Reviews'
import WhyChooseUs from '@/sections/WhyChooseUs'
import Contact from '@/sections/Contact'
import Navbar from '@/components/Navbar'
import Footer from '@/sections/Footer'
import SmoothScroll from '@/components/SmoothScroll'
import AnimatedCursor from '@/components/AnimatedCursor'
import LoadingScreen from '@/components/LoadingScreen'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'
import ScrollProgress from '@/components/ScrollProgress'

export default function Home() {
  return (
    <SmoothScroll>
      <LoadingScreen />
      <ScrollProgress />
      <AnimatedCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <FeaturedProjects />
        <WhyChooseUs />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </SmoothScroll>
  )
}
