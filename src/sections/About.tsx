import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const statRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const text = textRef.current
    const image = imageRef.current
    const stat = statRef.current
    if (!section || !text || !image) return

    // Text parallax (faster)
    gsap.fromTo(
      text,
      { y: 60 },
      {
        y: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    )

    // Image parallax (slower)
    gsap.fromTo(
      image,
      { y: 0 },
      {
        y: 40,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    )

    // Text reveal
    gsap.fromTo(
      text.children,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: text,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )

    // Stat counter animation
    if (stat) {
      const counter = { val: 0 }
      gsap.to(counter, {
        val: 12,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: stat,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        onUpdate: () => {
          if (stat) {
            stat.querySelector('.stat-number')!.textContent =
              Math.round(counter.val) + '+'
          }
        },
      })
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-[#F8F7F4] py-32 lg:py-40 px-8 lg:px-16 overflow-hidden"
    >
      <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20 max-w-7xl mx-auto">
        {/* Text — offset downward */}
        <div
          ref={textRef}
          className="w-full lg:w-[50%] lg:mt-20"
        >
          <p className="font-body text-[12px] uppercase tracking-[0.2em] text-[#6E6E6E] mb-4">
            BEHIND THE LENS
          </p>
          <h2 className="font-display text-[clamp(32px,3.5vw,48px)] leading-[1.2] text-[#1A1A1A]">
            We Don't Just Take Photos,
            <br />
            <em>We Preserve Emotions</em>
          </h2>
          <p className="font-body text-[16px] leading-[1.7] text-[#6E6E6E] mt-8">
            Founded in 2012, Lumiere has grown from a single photographer's
            dream into a collective of artists obsessed with light, emotion, and
            the poetry of human connection. We believe every love story deserves
            to be told like a film — with intention, beauty, and permanence.
          </p>
          <p className="font-body text-[16px] leading-[1.7] text-[#6E6E6E] mt-4">
            Our team of cinematographers and editors work in perfect harmony to
            deliver not just photographs, but timeless artifacts of your most
            cherished moments. From intimate elopements to grand destination
            weddings, we approach every project with the same reverence and
            dedication.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 mt-10 group"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <span className="font-body text-[13px] uppercase tracking-[0.1em] text-[#1A1A1A]">
              Meet the Team
            </span>
            <div className="w-10 h-[1px] bg-[#1A1A1A] transition-all duration-500 ease-signature group-hover:w-16 group-hover:bg-gold" />
          </a>
        </div>

        {/* Image */}
        <div
          ref={imageRef}
          className="w-full lg:w-[45%] relative"
        >
          <img
            src="/images/about-photographer.jpg"
            alt="Lumiere photographer at work"
            className="w-full h-auto object-cover"
            style={{ maxHeight: '70vh' }}
          />

          {/* Floating stat */}
          <div
            ref={statRef}
            className="absolute -bottom-6 -left-6 lg:-left-12 bg-white p-6 lg:p-8 shadow-xl"
          >
            <span className="stat-number font-display text-[clamp(36px,4vw,56px)] text-[#1A1A1A] leading-none">
              0+
            </span>
            <p className="font-body text-[12px] uppercase tracking-[0.15em] text-[#6E6E6E] mt-2">
              Years of Experience
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
