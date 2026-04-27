import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const infoRef = useRef<HTMLDivElement>(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    const title = titleRef.current
    const form = formRef.current
    const info = infoRef.current
    if (!section || !title || !form || !info) return

    // Background color transition handled by CSS gradient overlay

    // Title letter animation
    const chars = title.querySelectorAll('.char')
    gsap.fromTo(
      chars,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.04,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      }
    )

    // Form fields stagger
    gsap.fromTo(
      form.querySelectorAll('.form-field'),
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: form,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        delay: 0.3,
      }
    )

    // Info reveal
    gsap.fromTo(
      info.children,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: info,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        delay: 0.5,
      }
    )
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  const titleText = 'Begin Your Story'
  const titleChars = titleText.split('').map((char, i) => (
    <span key={i} className="char inline-block" style={{ whiteSpace: char === ' ' ? 'pre' : undefined }}>
      {char === ' ' ? '\u00A0' : char}
    </span>
  ))

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-[#1A1A1A] py-32 lg:py-40 px-8 lg:px-16 overflow-hidden"
    >
      {/* Gradient transition from white */}
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#F8F7F4] to-[#1A1A1A] -translate-y-full" />

      <div className="max-w-7xl mx-auto">
        <h2
          ref={titleRef}
          className="font-display text-[clamp(40px,5vw,72px)] leading-[1.1] text-white mb-16 lg:mb-24"
        >
          {titleChars}
        </h2>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="w-full lg:w-[55%] space-y-8"
          >
            <div className="form-field">
              <input
                type="text"
                placeholder="Your Name"
                required
                className="w-full bg-transparent border-b border-white/20 focus:border-gold text-white font-body text-[16px] py-4 outline-none transition-colors duration-500 placeholder:text-white/30"
              />
            </div>
            <div className="form-field">
              <input
                type="email"
                placeholder="Email Address"
                required
                className="w-full bg-transparent border-b border-white/20 focus:border-gold text-white font-body text-[16px] py-4 outline-none transition-colors duration-500 placeholder:text-white/30"
              />
            </div>
            <div className="form-field grid grid-cols-1 md:grid-cols-2 gap-8">
              <select
                required
                className="w-full bg-transparent border-b border-white/20 focus:border-gold text-white font-body text-[16px] py-4 outline-none transition-colors duration-500 appearance-none cursor-pointer"
                defaultValue=""
              >
                <option value="" disabled className="bg-[#1A1A1A]">
                  Event Type
                </option>
                <option value="wedding" className="bg-[#1A1A1A]">
                  Wedding
                </option>
                <option value="engagement" className="bg-[#1A1A1A]">
                  Engagement
                </option>
                <option value="maternity" className="bg-[#1A1A1A]">
                  Maternity / Newborn
                </option>
                <option value="corporate" className="bg-[#1A1A1A]">
                  Corporate / Branding
                </option>
                <option value="event" className="bg-[#1A1A1A]">
                  Event Coverage
                </option>
              </select>
              <input
                type="date"
                className="w-full bg-transparent border-b border-white/20 focus:border-gold text-white font-body text-[16px] py-4 outline-none transition-colors duration-500 placeholder:text-white/30"
              />
            </div>
            <div className="form-field">
              <select
                className="w-full bg-transparent border-b border-white/20 focus:border-gold text-white font-body text-[16px] py-4 outline-none transition-colors duration-500 appearance-none cursor-pointer"
                defaultValue=""
              >
                <option value="" disabled className="bg-[#1A1A1A]">
                  Budget Range
                </option>
                <option value="1-3k" className="bg-[#1A1A1A]">
                  $1,000 – $3,000
                </option>
                <option value="3-5k" className="bg-[#1A1A1A]">
                  $3,000 – $5,000
                </option>
                <option value="5-10k" className="bg-[#1A1A1A]">
                  $5,000 – $10,000
                </option>
                <option value="10k+" className="bg-[#1A1A1A]">
                  $10,000+
                </option>
              </select>
            </div>
            <div className="form-field">
              <textarea
                placeholder="Tell us about your vision..."
                rows={4}
                className="w-full bg-transparent border-b border-white/20 focus:border-gold text-white font-body text-[16px] py-4 outline-none transition-colors duration-500 resize-none placeholder:text-white/30"
              />
            </div>
            <div className="form-field pt-4">
              <button
                type="submit"
                className="group relative px-12 py-4 bg-white text-[#1A1A1A] font-body text-[13px] uppercase tracking-[0.15em] font-medium overflow-hidden transition-all duration-500 hover:bg-gold hover:text-[#1A1A1A]"
              >
                {submitted ? 'MESSAGE SENT' : 'CHECK AVAILABILITY'}
              </button>
            </div>
          </form>

          {/* Info */}
          <div ref={infoRef} className="w-full lg:w-[40%] space-y-10">
            <div>
              <p className="font-display text-2xl text-white leading-relaxed">
                Let's create something
                <br />
                <em className="text-gold">extraordinary</em> together.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <p className="font-body text-[11px] uppercase tracking-[0.2em] text-white/40 mb-2">
                  Email
                </p>
                <a
                  href="mailto:hello@lumiere.studio"
                  className="font-body text-[16px] text-white hover:text-gold transition-colors duration-300"
                >
                  hello@lumiere.studio
                </a>
              </div>

              <div>
                <p className="font-body text-[11px] uppercase tracking-[0.2em] text-white/40 mb-2">
                  Phone
                </p>
                <a
                  href="tel:+15552345678"
                  className="font-body text-[16px] text-white hover:text-gold transition-colors duration-300"
                >
                  +1 (555) 234-5678
                </a>
              </div>

              <div>
                <p className="font-body text-[11px] uppercase tracking-[0.2em] text-white/40 mb-2">
                  Locations
                </p>
                <p className="font-body text-[16px] text-white">
                  New York &middot; Paris &middot; Mumbai
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/15552345678"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 border border-white/20 text-white font-body text-[13px] uppercase tracking-[0.1em] hover:border-gold hover:text-gold transition-all duration-500"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
