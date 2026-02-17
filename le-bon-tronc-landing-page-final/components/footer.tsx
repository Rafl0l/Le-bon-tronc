import { OrnamentDivider } from "./art-nouveau-ornament"

export function Footer() {
  return (
    <footer className="border-t border-primary/10 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center gap-2">
            <span className="font-serif text-2xl tracking-[0.25em] text-foreground">
              LE BON TRONC
            </span>
            <span className="font-body text-[10px] uppercase tracking-[0.5em] text-muted-foreground">
              Papeterie de Prestige
            </span>
          </div>

          <OrnamentDivider />

          {/* Links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-8 font-body text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <li>
                <a href="#story" className="transition-colors hover:text-primary">
                  Heritage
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
                <a href="#acquire" className="transition-colors hover:text-primary">
                  Acquire
                </a>
              </li>
            </ul>
          </nav>

          {/* Copyright */}
          <div className="flex flex-col items-center gap-1">
            <p className="font-body text-[11px] tracking-widest text-muted-foreground/60">
              {'MCMIII \u2014 MMXXVI'}
            </p>
            <p className="font-body text-[11px] tracking-widest text-muted-foreground/40">
              All rights reserved. Le Bon Tronc Maison.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
