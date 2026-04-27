import { useState, useRef, useCallback } from 'react'

export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const toggle = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio()
      audioRef.current.loop = true
      audioRef.current.volume = 0.3
    }

    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(() => {})
    }
    setIsPlaying(!isPlaying)
  }, [isPlaying])

  return (
    <button
      onClick={toggle}
      className="relative w-10 h-10 flex items-center justify-center group"
      aria-label="Toggle ambient music"
    >
      <div className={`flex items-end gap-[3px] h-4 ${isPlaying ? 'opacity-100' : 'opacity-40 group-hover:opacity-70'} transition-opacity duration-300`}>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className={`w-[2px] bg-[#1A1A1A] transition-all duration-300 ${
              isPlaying ? 'animate-music-bar' : 'h-1'
            }`}
            style={{
              animationDelay: `${i * 0.15}s`,
              height: isPlaying ? undefined : '4px',
            }}
          />
        ))}
      </div>
      <style>{`
        @keyframes music-bar {
          0%, 100% { height: 4px; }
          50% { height: 16px; }
        }
        .animate-music-bar {
          animation: music-bar 0.8s ease-in-out infinite;
        }
      `}</style>
    </button>
  )
}
