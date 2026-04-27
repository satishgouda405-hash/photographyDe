import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const portfolioItems = [
  {
    id: 1,
    image: '/images/portfolio-bride-portrait.jpg',
    category: 'WEDDING',
    title: 'Eternal Grace',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 2,
    image: '/images/portfolio-couple-forest.jpg',
    category: 'COUPLES',
    title: 'Misty Embrace',
    aspect: 'aspect-[3/2]',
  },
  {
    id: 3,
    image: '/images/portfolio-maternity-golden.jpg',
    category: 'MATERNITY',
    title: 'Golden Expectation',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 4,
    image: '/images/portfolio-corporate-luxe.jpg',
    category: 'CORPORATE',
    title: 'Executive Presence',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 5,
    image: '/images/portfolio-beach-wedding.jpg',
    category: 'BEACH WEDDING',
    title: 'Tides of Joy',
    aspect: 'aspect-[3/2]',
  },
  {
    id: 6,
    image: '/images/portfolio-newborn-soft.jpg',
    category: 'NEWBORN',
    title: 'Tiny Miracle',
    aspect: 'aspect-square',
  },
]

function PortfolioCard({
  item,
  index,
}: {
  item: (typeof portfolioItems)[0]
  index: number
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const mousePos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    gsap.fromTo(
      card,
      { y: 80, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
        delay: index * 0.1,
      }
    )
  }, [index])

  const handleMouseMove = (e: React.MouseEvent) => {
    const card = cardRef.current
    const img = imageRef.current
    if (!card || !img) return

    const rect = card.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8

    mousePos.current = { x, y }
    gsap.to(img, {
      x: -x,
      y: -y,
      duration: 0.6,
      ease: 'power2.out',
    })
  }

  const handleMouseLeave = () => {
    const img = imageRef.current
    if (!img) return
    gsap.to(img, { x: 0, y: 0, duration: 0.8, ease: 'power3.out' })
  }

  return (
    <>
      <div
        ref={cardRef}
        className={`relative overflow-hidden ${item.aspect} opacity-0`}
        data-cursor-hover
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setLightboxOpen(true)}
      >
        <img
          ref={imageRef}
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover scale-105 will-change-transform"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 ease-signature flex flex-col justify-end p-6">
          <span className="font-body text-[11px] uppercase tracking-[0.2em] text-white/70">
            {item.category}
          </span>
          <span className="font-display text-xl text-white mt-1">
            {item.title}
          </span>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
            onClick={() => setLightboxOpen(false)}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <img
            src={item.image}
            alt={item.title}
            className="max-w-full max-h-[90vh] object-contain animate-lightbox-in"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
            <span className="font-body text-[11px] uppercase tracking-[0.2em] text-white/50">
              {item.category}
            </span>
            <p className="font-display text-2xl text-white mt-1">{item.title}</p>
          </div>
          <style>{`
            @keyframes lightbox-in {
              from { opacity: 0; transform: scale(0.9); }
              to { opacity: 1; transform: scale(1); }
            }
            .animate-lightbox-in {
              animation: lightbox-in 0.4s cubic-bezier(0.25, 1, 0.5, 1) forwards;
            }
          `}</style>
        </div>
      )}
    </>
  )
}

export default function Portfolio() {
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
      id="portfolio"
      className="relative bg-white py-32 lg:py-40 px-8 lg:px-16"
    >
      <div ref={titleRef} className="mb-20">
        <p
          data-reveal-child
          className="font-body text-[12px] uppercase tracking-[0.2em] text-[#6E6E6E] mb-4"
        >
          SELECTED WORKS
        </p>
        <h2
          data-reveal-child
          className="font-display text-[clamp(36px,4vw,48px)] leading-[1.2] text-[#1A1A1A]"
        >
          Our Portfolio
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {portfolioItems.map((item, index) => (
          <PortfolioCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  )
}
