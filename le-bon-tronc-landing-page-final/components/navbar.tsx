"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-primary/10 bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex flex-col items-center">
          <span className="font-serif text-xl tracking-[0.25em] text-foreground md:text-2xl">
            LE BON TRONC
          </span>
          <span className="font-body text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
            Paper Clips Since 1903
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-10 font-body text-sm uppercase tracking-[0.2em] text-muted-foreground md:flex">
          <li>
            <a href="#story" className="transition-colors hover:text-primary">
              Story
            </a>
          </li>
          <li>
            <a href="#features" className="transition-colors hover:text-primary">
              Collection
            </a>
          </li>
          <li>
            <a href="#gallery" className="transition-colors hover:text-primary">
              Gallery
            </a>
          </li>
          <li>
            <a
              href="#acquire"
              className="border border-primary/30 px-5 py-2 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Acquire
            </a>
          </li>
        </ul>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-foreground md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="border-t border-primary/10 bg-background px-6 py-6 md:hidden">
          <ul className="flex flex-col gap-6 font-body text-sm uppercase tracking-[0.2em] text-muted-foreground">
            <li>
              <a
                href="#story"
                onClick={() => setIsOpen(false)}
                className="transition-colors hover:text-primary"
              >
                Story
              </a>
            </li>
            <li>
              <a
                href="#features"
                onClick={() => setIsOpen(false)}
                className="transition-colors hover:text-primary"
              >
                Collection
              </a>
            </li>
            <li>
              <a
                href="#gallery"
                onClick={() => setIsOpen(false)}
                className="transition-colors hover:text-primary"
              >
                Gallery
              </a>
            </li>
            <li>
              <a
                href="#acquire"
                onClick={() => setIsOpen(false)}
                className="border border-primary/30 px-5 py-2 text-center text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Acquire
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}
