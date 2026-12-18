import { testimonials } from '../../data/content'

export function Testimonials() {
  return (
    <section className="border-t border-light-outline-variant bg-light-surface-container-low py-section-md lg:py-section-lg">
      <div className="mx-auto max-w-7xl px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="mb-gutter-xl flex flex-col justify-between gap-gutter-sm sm:flex-row sm:items-end">
          <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface md:text-headline-lg">
            Trusted for Everyday Journeys
          </h2>
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Illustrative passenger stories
          </span>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="flex h-full flex-col justify-between gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface p-6"
            >
              <p className="text-pretty font-body text-body-md text-light-on-surface">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="border-t border-light-outline-variant pt-gutter-sm">
                <p className="font-title text-title-md text-light-on-surface">{item.name}</p>
                <p className="font-label text-label-sm text-light-on-surface-variant">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
