"use client"

import { Play, Volume2, VolumeX } from "lucide-react"
import { useState, useRef } from "react"
import { OrnamentDivider } from "./art-nouveau-ornament"

export function HeroSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  const handlePlay = () => {
    setIsPlaying(true)
    if (videoRef.current) {
      videoRef.current.play()
    }
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
    }
  }

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24">
      {/* Subtle warm overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_hsl(30,18%,88%)_100%)]" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-12">
        {/* Tagline above title */}
        <p className="font-body text-xs uppercase tracking-[0.5em] text-muted-foreground">
          Established MCMIII
        </p>

        {/* Title */}
        <h1 className="text-balance text-center font-serif text-5xl leading-tight tracking-wide text-foreground md:text-7xl lg:text-8xl">
          Le Bon Tronc
        </h1>

        <OrnamentDivider />

        <p className="max-w-xl text-center font-body text-lg leading-relaxed text-muted-foreground md:text-xl">
          Where artisanal mastery meets the timeless elegance of turn-of-the-century European craftsmanship.
          Each piece, a testament to an era of uncompromising beauty.
        </p>

        {/* Video section */}
        <div className="relative w-full max-w-3xl overflow-hidden border border-primary/15 shadow-2xl shadow-primary/5">
          <div className="aspect-video w-full bg-card">
            {/* Video element always present, hidden behind poster overlay when not playing */}
            <video
              ref={videoRef}
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/GEN-4T~1-8fLFXXaI1zqC6VpJJTnjQD3vP4XvVS.MP4"
              muted={isMuted}
              playsInline
              loop
              className={`h-full w-full object-cover ${isPlaying ? "block" : "hidden"}`}
            />

            {!isPlaying ? (
              <div className="relative flex h-full w-full items-center justify-center">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Luxury%20paper%20clip.jpg-YndycVIDF1C3V961lOclJjenCH8Je5.png"
                  alt="Le Bon Tronc luxury paper clip product in elegant vintage packaging"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-foreground/20" />
                <button
                  onClick={handlePlay}
                  className="absolute flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary-foreground/80 bg-primary/80 text-primary-foreground backdrop-blur-sm transition-all hover:scale-110 hover:bg-primary"
                  aria-label="Play product reveal video"
                >
                  <Play size={28} className="ml-1" />
                </button>
                <div className="absolute bottom-6 left-6 right-6 text-center">
                  <p className="font-body text-xs uppercase tracking-[0.4em] text-primary-foreground/80">
                    Watch the Reveal
                  </p>
                </div>
              </div>
            ) : (
              <button
                onClick={toggleMute}
                className="absolute bottom-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-foreground/50 text-primary-foreground backdrop-blur-sm transition-all hover:bg-foreground/70"
                aria-label={isMuted ? "Unmute video" : "Mute video"}
              >
                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
            )}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-2 pb-8">
          <p className="font-body text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
            Discover
          </p>
          <div className="h-10 w-px bg-primary/20" />
        </div>
      </div>
    </section>
  )
}
