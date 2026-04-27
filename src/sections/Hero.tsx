import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroParticles from '../components/HeroParticles'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const captionRef = useRef<HTMLParagraphElement>(null)
  const title1Ref = useRef<HTMLHeadingElement>(null)
  const title2Ref = useRef<HTMLHeadingElement>(null)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const image = imageRef.current
    const caption = captionRef.current
    const title1 = title1Ref.current
    const title2 = title2Ref.current
    const indicator = scrollIndicatorRef.current

    if (!section || !image || !caption || !title1 || !title2) return

    // Entry animations
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.fromTo(
      image,
      { scale: 1.15 },
      { scale: 1, duration: 2.2, ease: 'power2.out' }
    )
    tl.fromTo(
      caption,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2 },
      0.4
    )
    tl.fromTo(
      title1,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2 },
      0.5
    )
    tl.fromTo(
      title2,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2 },
      0.65
    )
    tl.fromTo(
      indicator,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 },
      0.9
    )

    // Parallax on scroll
    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        if (image) {
          gsap.set(image, { y: self.progress * 80 })
        }
      },
    })

    return () => {
      tl.kill()
      st.kill()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full overflow-hidden bg-white"
      style={{ height: '100vh' }}
    >
      <div className="flex h-full">
        {/* Left — Image + Particles */}
        <div
          ref={imageRef}
          className="relative w-full lg:w-[55%] h-full overflow-hidden"
        >
          <img
            src="/images/hero-wedding-closeup.jpg"
            alt="Luxury wedding photography"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-white/20" />
          <HeroParticles />
        </div>

        {/* Right — Text */}
        <div
          ref={textRef}
          className="hidden lg:flex w-[45%] h-full flex-col justify-center px-16 xl:px-24 bg-white"
        >
          <p
            ref={captionRef}
            className="font-body text-[12px] uppercase tracking-[0.2em] text-[#6E6E6E] mb-8 opacity-0"
          >
            LUXURY WEDDING PHOTOGRAPHY
          </p>

          <h1 className="font-display text-[clamp(42px,5vw,72px)] leading-[1.1] tracking-[-0.02em] text-[#1A1A1A]">
            <span ref={title1Ref} className="block opacity-0">
              Capturing Timeless
            </span>
            <span
              ref={title2Ref}
              className="block italic opacity-0"
              style={{ fontStyle: 'italic' }}
            >
              Moments
            </span>
          </h1>

          <div className="mt-12 flex items-center gap-4">
            <div className="w-16 h-[1px] bg-gold" />
            <span className="font-body text-[12px] uppercase tracking-[0.15em] text-[#6E6E6E]">
              Scroll to explore
            </span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-0"
      >
        <div className="w-[1px] h-12 bg-[#1A1A1A]/20 overflow-hidden">
          <div className="w-full h-4 bg-gold animate-scroll-down" />
        </div>
        <style>{`
          @keyframes scroll-down {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(300%); }
          }
          .animate-scroll-down {
            animation: scroll-down 1.8s ease-in-out infinite;
          }
        `}</style>
      </div>

      {/* Mobile text overlay */}
      <div className="absolute inset-0 lg:hidden flex flex-col justify-end p-8 bg-gradient-to-t from-black/60 via-black/20 to-transparent">
        <p className="font-body text-[11px] uppercase tracking-[0.2em] text-white/70 mb-4">
          LUXURY WEDDING PHOTOGRAPHY
        </p>
        <h1 className="font-display text-[42px] leading-[1.1] text-white">
          Capturing Timeless
          <br />
          <em>Moments</em>
        </h1>
      </div>
    </section>
  )
}
