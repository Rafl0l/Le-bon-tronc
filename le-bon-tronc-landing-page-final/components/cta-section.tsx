import { OrnamentDivider, FrameBorder } from "./art-nouveau-ornament"

export function CtaSection() {
  return (
    <section id="acquire" className="bg-card px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <FrameBorder>
          <div className="flex flex-col items-center gap-8 text-center">
            <p className="font-body text-xs uppercase tracking-[0.5em] text-muted-foreground">
              Acquire Yours
            </p>

            <h2 className="text-balance font-serif text-3xl leading-tight text-foreground md:text-5xl">
              The Heritage Edition
            </h2>

            <OrnamentDivider />

            <p className="max-w-lg font-body text-base leading-relaxed text-muted-foreground md:text-lg">
              A set of twelve hand-finished sterling silver paper clips, presented in a
              silk-lined leather case with a certificate of authenticity numbered by the
              master artisan.
            </p>

            {/* Price display */}
            <div className="flex flex-col items-center gap-2">
              <p className="font-body text-xs uppercase tracking-[0.4em] text-muted-foreground">
                Starting from
              </p>
              <p className="font-serif text-5xl text-foreground md:text-6xl">
                {'$248'}
              </p>
              <p className="font-body text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Per Heritage Set of XII
              </p>
            </div>

            {/* Included items */}
            <div className="grid w-full max-w-sm gap-3 text-left">
              {[
                "XII Hand-finished silver clips",
                "Silk-lined leather presentation case",
                "Certificate of authenticity",
                "Artisan care guide on parchment",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 border-b border-primary/10 pb-3"
                >
                  <div className="h-1.5 w-1.5 rotate-45 bg-primary/40" />
                  <p className="font-body text-sm text-muted-foreground">{item}</p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <a
              href="#"
              className="group relative mt-4 inline-flex items-center gap-3 overflow-hidden border-2 border-primary bg-primary px-10 py-4 font-body text-sm uppercase tracking-[0.3em] text-primary-foreground transition-all duration-500 hover:bg-transparent hover:text-primary"
            >
              <span className="relative z-10">Place Your Order</span>
              <svg
                width="20"
                height="8"
                viewBox="0 0 20 8"
                fill="none"
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                <path
                  d="M0 4h18M14 0l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
            </a>

            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-muted-foreground/60">
              Complimentary worldwide shipping on all orders
            </p>
          </div>
        </FrameBorder>
      </div>
    </section>
  )
}
