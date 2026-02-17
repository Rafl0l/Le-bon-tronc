import { OrnamentDivider } from "./art-nouveau-ornament"

const features = [
  {
    number: "I",
    title: "Vintage Craftsmanship",
    description:
      "Each clip is meticulously shaped by hand, employing century-old techniques passed through four generations of master artisans. No two pieces are identical, bearing the subtle marks of human artistry that no machine could replicate.",
    detail: "Hand-forged since 1903",
  },
  {
    number: "II",
    title: "Silver & Red Details",
    description:
      "Premium sterling silver meets rich burgundy enamel accents, creating a striking contrast that defines the Le Bon Tronc aesthetic. The silver is burnished using traditional methods to achieve a warm, antique lustre.",
    detail: "Sterling silver, burgundy enamel",
  },
  {
    number: "III",
    title: "Collectible Quality",
    description:
      "Limited editions and numbered runs make each Le Bon Tronc set a treasured collectible. Housed in hand-stitched leather cases lined with silk, they are as much display pieces as functional instruments.",
    detail: "Numbered limited editions",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="bg-card px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-20 flex flex-col items-center gap-6 text-center">
          <p className="font-body text-xs uppercase tracking-[0.5em] text-muted-foreground">
            The Collection
          </p>
          <h2 className="text-balance font-serif text-3xl leading-tight text-foreground md:text-5xl">
            Three Pillars of Excellence
          </h2>
          <OrnamentDivider />
        </div>

        <div className="grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
          {features.map((feature) => (
            <article
              key={feature.number}
              className="group flex flex-col items-center gap-6 border border-primary/10 bg-background p-8 text-center transition-all duration-500 hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5 md:p-10"
            >
              {/* Roman numeral */}
              <span className="font-serif text-4xl text-primary/30 transition-colors duration-500 group-hover:text-primary/60">
                {feature.number}
              </span>

              {/* Decorative line */}
              <div className="h-px w-16 bg-primary/20 transition-all duration-500 group-hover:w-24 group-hover:bg-primary/40" />

              <h3 className="font-serif text-xl tracking-wide text-foreground md:text-2xl">
                {feature.title}
              </h3>

              <p className="font-body text-sm leading-relaxed text-muted-foreground md:text-base">
                {feature.description}
              </p>

              <p className="mt-auto font-body text-[11px] uppercase tracking-[0.3em] text-primary/60">
                {feature.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
