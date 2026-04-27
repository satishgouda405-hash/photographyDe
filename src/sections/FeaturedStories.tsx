import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stories = [
  {
    label: 'FEATURED STORY',
    title: 'Ananya & Rahul',
    subtitle: 'Beach Wedding — Goa, India',
    description:
      'A three-day celebration on the shores of Goa. Golden sunsets, barefoot vows, and a sky full of stars. We documented every stolen glance and every joyful tear, crafting a visual narrative that will transport them back to those magical moments for decades to come.',
    image: '/images/portfolio-beach-wedding.jpg',
  },
]

export default function FeaturedStories() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const image = imageRef.current
    const content = contentRef.current
    if (!section || !image || !content) return

    // Image parallax
    gsap.to(image, {
      y: -60,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })

    // Content reveal
    gsap.fromTo(
      content.children,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: content,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, [])

  const story = stories[0]

  return (
    <section
      ref={sectionRef}
      id="stories"
      className="relative bg-[#F8F7F4] py-32 lg:py-40 px-8 lg:px-16 overflow-hidden"
    >
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        {/* Image */}
        <div
          ref={imageRef}
          className="w-full lg:w-[60%] overflow-hidden"
        >
          <img
            src={story.image}
            alt={story.title}
            className="w-full h-auto object-cover"
            style={{ maxHeight: '70vh' }}
          />
        </div>

        {/* Content */}
        <div
          ref={contentRef}
          className="w-full lg:w-[40%] flex flex-col"
        >
          <p className="font-body text-[12px] uppercase tracking-[0.2em] text-[#6E6E6E] mb-4">
            {story.label}
          </p>
          <h2 className="font-display text-[clamp(32px,3.5vw,48px)] leading-[1.2] text-[#1A1A1A]">
            {story.title}
          </h2>
          <p className="font-display text-xl italic text-gold mt-2">
            {story.subtitle}
          </p>
          <p className="font-body text-[16px] leading-[1.7] text-[#6E6E6E] mt-8">
            {story.description}
          </p>
          <a
            href="#portfolio"
            className="inline-flex items-center gap-3 mt-10 group"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <span className="font-body text-[13px] uppercase tracking-[0.1em] text-[#1A1A1A]">
              View Full Gallery
            </span>
            <div className="w-10 h-[1px] bg-[#1A1A1A] transition-all duration-500 ease-signature group-hover:w-16 group-hover:bg-gold" />
          </a>
        </div>
      </div>
    </section>
  )
}
