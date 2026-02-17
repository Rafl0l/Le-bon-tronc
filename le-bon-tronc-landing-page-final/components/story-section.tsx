import { OrnamentDivider, FrameBorder } from "./art-nouveau-ornament"

export function StorySection() {
  return (
    <section id="story" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <FrameBorder>
          <div className="flex flex-col items-center gap-8 text-center">
            <p className="font-body text-xs uppercase tracking-[0.5em] text-muted-foreground">
              Our Heritage
            </p>

            <h2 className="text-balance font-serif text-3xl leading-tight text-foreground md:text-5xl">
              A Legacy Forged in Silver
            </h2>

            <OrnamentDivider />

            <div className="max-w-2xl space-y-6 font-body text-base leading-relaxed text-muted-foreground md:text-lg">
              <p>
                In the gilded workshops of early twentieth-century Europe, master artisans
                dedicated their lives to transforming the mundane into the magnificent.
                Le Bon Tronc was born from this very tradition in 1903, when founder
                Henri Beaumont first envisioned a paper clip worthy of royalty.
              </p>
              <p>
                Each Le Bon Tronc clip is hand-finished using techniques passed down through
                four generations of craftsmen. The silver is polished to a mirror sheen,
                the burgundy enamel applied with the precision of a miniaturist, and every
                curve shaped to evoke the flowing lines of the Art Nouveau movement.
              </p>
              <p className="font-serif text-xl italic text-primary md:text-2xl">
                {'"'}To hold a Le Bon Tronc is to hold a century of devotion.{'"'}
              </p>
              <p className="text-sm">
                {'— Henri Beaumont, Founder, 1903'}
              </p>
            </div>
          </div>
        </FrameBorder>
      </div>
    </section>
  )
}
