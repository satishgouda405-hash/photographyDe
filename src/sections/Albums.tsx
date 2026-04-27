import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const albumImages = [
  '/images/album-leather-book.jpg',
  '/images/hero-wedding-closeup.jpg',
  '/images/portfolio-bride-portrait.jpg',
]

export default function Albums() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(1)
  const isDragging = useRef(false)
  const startX = useRef(0)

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

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    isDragging.current = true
    startX.current = 'touches' in e ? e.touches[0].clientX : e.clientX
  }

  const handleDragEnd = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging.current) return
    isDragging.current = false

    const endX = 'changedTouches' in e ? e.changedTouches[0].clientX : e.clientX
    const diff = startX.current - endX

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setActiveIndex((prev) => Math.min(prev + 1, albumImages.length - 1))
      } else {
        setActiveIndex((prev) => Math.max(prev - 1, 0))
      }
    }
  }

  return (
    <section
      ref={sectionRef}
      id="albums"
      className="relative bg-white py-32 lg:py-40 px-8 lg:px-16 overflow-hidden"
    >
      <div ref={titleRef} className="text-center mb-16">
        <p className="font-body text-[12px] uppercase tracking-[0.2em] text-[#6E6E6E] mb-4">
          HEIRLOOM QUALITY
        </p>
        <h2 className="font-display text-[clamp(36px,4vw,48px)] leading-[1.2] text-[#1A1A1A]">
          A Legacy in Print
        </h2>
        <p className="font-body text-[16px] text-[#6E6E6E] mt-4 max-w-lg mx-auto">
          Handcrafted Leather, Matte Glass, and Timeless Binding
        </p>
      </div>

      {/* 3D Carousel */}
      <div
        className="relative flex items-center justify-center"
        style={{ perspective: '1200px', height: '400px' }}
        onMouseDown={handleDragStart}
        onMouseUp={handleDragEnd}
        onTouchStart={handleDragStart}
        onTouchEnd={handleDragEnd}
      >
        {albumImages.map((img, index) => {
          const offset = index - activeIndex
          const isActive = index === activeIndex

          return (
            <div
              key={index}
              className="absolute transition-all duration-700 ease-signature cursor-grab active:cursor-grabbing"
              style={{
                transform: `
                  translateX(${offset * 280}px)
                  translateZ(${isActive ? 0 : -200}px)
                  rotateY(${offset * -25}deg)
                  scale(${isActive ? 1 : 0.8})
                `,
                opacity: Math.abs(offset) > 1 ? 0 : isActive ? 1 : 0.5,
                zIndex: isActive ? 10 : 5 - Math.abs(offset),
                boxShadow: isActive
                  ? '0 25px 60px rgba(0,0,0,0.25)'
                  : '0 10px 30px rgba(0,0,0,0.1)',
              }}
              onClick={() => setActiveIndex(index)}
            >
              <img
                src={img}
                alt={`Album ${index + 1}`}
                className="w-72 h-48 object-cover"
                draggable={false}
              />
            </div>
          )
        })}
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-3 mt-12">
        {albumImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-500 ${
              index === activeIndex ? 'bg-gold w-8' : 'bg-[#D4AF37]/30'
            }`}
            aria-label={`Go to album ${index + 1}`}
          />
        ))}
      </div>

      <p className="font-body text-[14px] text-[#6E6E6E] text-center mt-8 max-w-md mx-auto">
        Each album is handcrafted in Italy, bound in full-grain leather or linen.
        Every page is a window back into your most precious day.
      </p>
    </section>
  )
}
