export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#1A1A1A] py-10 px-8 lg:px-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="font-body text-[12px] text-white/40 tracking-[0.1em]">
          &copy; 2024 Lumiere Studio. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          {/* Instagram */}
          <a
            href="#"
            className="text-white/40 hover:text-gold transition-colors duration-300"
            aria-label="Instagram"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>

          {/* Pinterest */}
          <a
            href="#"
            className="text-white/40 hover:text-gold transition-colors duration-300"
            aria-label="Pinterest"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          </a>

          {/* Behance */}
          <a
            href="#"
            className="text-white/40 hover:text-gold transition-colors duration-300"
            aria-label="Behance"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 3h6a4 4 0 0 1 4 4 4 4 0 0 1-4 4H3V3z" />
              <path d="M3 11h7a4 4 0 0 1 4 4 4 4 0 0 1-4 4H3v-8z" />
              <path d="M15 5h6" />
              <path d="M15 15a4 4 0 1 0 6 0 4 4 0 1 0-6 0z" />
            </svg>
          </a>
        </div>

        <button
          onClick={scrollToTop}
          className="group flex items-center gap-2 text-white/40 hover:text-gold transition-colors duration-300"
          aria-label="Back to top"
        >
          <span className="font-body text-[11px] uppercase tracking-[0.15em]">
            Top
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="transition-transform duration-300 group-hover:-translate-y-1"
          >
            <path d="M18 15l-6-6-6 6" />
          </svg>
        </button>
      </div>
    </footer>
  )
}
