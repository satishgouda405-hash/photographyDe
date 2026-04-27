import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    num: '01',
    title: 'Wedding Photography',
    description:
      'Cinematic storytelling for your perfect day. From intimate ceremonies to grand celebrations.',
    price: 'Starting from $3,500',
    image: '/images/portfolio-bride-portrait.jpg',
  },
  {
    num: '02',
    title: 'Couples & Engagement',
    description:
      'Intimate sessions that capture your unique bond and the chemistry between you.',
    price: 'Starting from $1,200',
    image: '/images/portfolio-couple-forest.jpg',
  },
  {
    num: '03',
    title: 'Maternity & Newborn',
    description:
      'Delicate, timeless portraits of new beginnings and the miracle of life.',
    price: 'Starting from $1,500',
    image: '/images/portfolio-maternity-golden.jpg',
  },
  {
    num: '04',
    title: 'Corporate Branding',
    description:
      'Executive imagery that elevates your brand and communicates authority.',
    price: 'Custom quote',
    image: '/images/portfolio-corporate-luxe.jpg',
  },
  {
    num: '05',
    title: 'Event Coverage',
    description:
      'Every laugh, every toast, every meaningful moment preserved forever.',
    price: 'Starting from $2,000',
    image: '/images/portfolio-beach-wedding.jpg',
  },
]

function ServiceRow({
  service,
  index,
}: {
  service: (typeof services)[0]
  index: number
}) {
  const rowRef = useRef<HTMLDivElement>(null)
  const thumbRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const row = rowRef.current
    if (!row) return

    gsap.fromTo(
      row,
      { x: -60, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: row,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
        delay: index * 0.1,
      }
    )
  }, [index])

  const handleMouseMove = (e: React.MouseEvent) => {
    const thumb = thumbRef.current
    if (!thumb) return
    const rect = rowRef.current?.getBoundingClientRect()
    if (!rect) return

    const x = e.clientX - rect.left - 120
    const y = e.clientY - rect.top - 80

    gsap.to(thumb, {
      x,
      y,
      duration: 0.5,
      ease: 'power2.out',
    })
  }

  return (
    <div
      ref={rowRef}
      className="relative border-t border-[#E5E5E5] py-8 lg:py-10 px-4 lg:px-8 group cursor-pointer transition-colors duration-500 hover:bg-[#F8F7F4] opacity-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-baseline gap-6 lg:gap-10 flex-1">
          <span className="font-body text-[12px] text-gold tracking-[0.1em]">
            {service.num}
          </span>
          <h3
            className="font-display text-[clamp(22px,3vw,28px)] text-[#1A1A1A] transition-transform duration-500 ease-signature group-hover:translate-x-3"
          >
            {service.title}
          </h3>
        </div>
        <div className="hidden lg:flex items-center gap-10">
          <span className="font-body text-[13px] text-[#6E6E6E]">
            {service.price}
          </span>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1A1A1A"
            strokeWidth="1.5"
            className="transition-transform duration-500 ease-signature group-hover:translate-x-1 group-hover:-translate-y-1"
          >
            <path d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </div>
      </div>
      <p className="font-body text-[14px] text-[#6E6E6E] mt-2 ml-12 lg:ml-20 max-w-xl transition-all duration-500 ease-signature opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-20">
        {service.description}
      </p>

      {/* Floating thumbnail */}
      <div
        ref={thumbRef}
        className={`absolute w-60 h-40 overflow-hidden pointer-events-none z-10 transition-opacity duration-300 ${
          hovered ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ willChange: 'transform' }}
      >
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  )
}

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!titleRef.current) return
    gsap.fromTo(
      titleRef.current.children,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, [])

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-white py-32 lg:py-40 px-8 lg:px-16"
    >
      <div ref={titleRef} className="mb-16">
        <p className="font-body text-[12px] uppercase tracking-[0.2em] text-[#6E6E6E] mb-4">
          WHAT WE OFFER
        </p>
        <h2 className="font-display text-[clamp(36px,4vw,48px)] leading-[1.2] text-[#1A1A1A]">
          Signature Services
        </h2>
      </div>

      <div className="border-b border-[#E5E5E5]">
        {services.map((service, index) => (
          <ServiceRow key={service.num} service={service} index={index} />
        ))}
      </div>
    </section>
  )
}
