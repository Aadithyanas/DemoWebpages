'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const useScrollReveal = (selector: string, options: any = {}) => {
  useEffect(() => {
    const elements = document.querySelectorAll(selector)
    
    elements.forEach((el) => {
      gsap.fromTo(
        el,
        {
          opacity: 0,
          y: 50,
          ...options.from
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            ...options.scrollTrigger
          },
          ...options.to
        }
      )
    })
  }, [selector, options])
}
