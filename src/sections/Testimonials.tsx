import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    quote:
      'The photos felt like stills from a movie. Every time I look at them, I fall in love all over again.',
    author: 'Ananya & Rahul',
    detail: 'Beach Wedding, Goa',
  },
  {
    quote:
      "They didn't just capture our wedding — they captured our souls. The album sits on our coffee table and still makes guests weep.",
    author: 'Priya & James',
    detail: 'Garden Wedding, Tuscany',
  },
  {
    quote:
      'Professional, invisible, and impossibly talented. They were everywhere yet nowhere. The mark of true artists.',
    author: 'Luxe Hotels International',
    detail: 'Corporate Branding',
  },
]

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning || index === currentIndex) return
      setIsTransitioning(true)

      const tl = gsap.timeline({
        onComplete: () => {
          setCurrentIndex(index)
          setIsTransitioning(false)
        },
      })

      tl.to(contentRef.current, {
        opacity: 0,
        y: -20,
        filter: 'blur(5px)',
        duration: 0.5,
        ease: 'power2.in',
      })

      tl.call(() => setCurrentIndex(index))

      tl.fromTo(
        contentRef.current,
        { opacity: 0, y: 30, filter: 'blur(8px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.7,
          ease: 'power2.out',
        }
      )
    },
    [currentIndex, isTransitioning]
  )

  // Auto-advance
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % testimonials.length
        goTo(next)
        return prev
      })
    }, 6000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [goTo])

  const current = testimonials[currentIndex]

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F8F7F4] min-h-screen flex items-center justify-center py-32 px-8"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Decorative quote */}
        <span className="font-display text-[120px] leading-none text-[#E5E5E5] select-none">
          &ldquo;
        </span>

        <div ref={contentRef} className="-mt-12">
          <p className="font-display text-[clamp(22px,3vw,28px)] leading-[1.5] text-[#1A1A1A] italic">
            &ldquo;{current.quote}&rdquo;
          </p>
          <div className="mt-10">
            <p className="font-body text-[13px] uppercase tracking-[0.15em] text-[#1A1A1A]">
              {current.author}
            </p>
            <p className="font-body text-[12px] text-[#6E6E6E] mt-1">
              {current.detail}
            </p>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-16">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={`w-2 h-2 rounded-full transition-all duration-500 ${
                index === currentIndex ? 'bg-gold w-8' : 'bg-[#D4AF37]/30'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
