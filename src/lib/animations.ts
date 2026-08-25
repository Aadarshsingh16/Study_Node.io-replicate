import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const ease = [0.22, 1, 0.36, 1] as const

export function fadeInUp(element: Element | null, delay = 0, duration = 0.8) {
  if (!element) return
  gsap.fromTo(
    element,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration,
      delay,
      ease: 'power3.out',
    }
  )
}

export function createScrollReveal(
  elements: Element[],
  options: Partial<ScrollTrigger.Vars> = {}
) {
  elements.forEach((el, i) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
          ...options,
        },
      }
    )
  })
}

export function createScaleReveal(element: Element | null) {
  if (!element) return
  gsap.fromTo(
    element,
    { opacity: 0, scale: 0.96, y: 40 },
    {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    }
  )
}
