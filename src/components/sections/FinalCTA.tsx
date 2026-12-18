export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-light-primary py-section-md text-light-on-primary lg:py-section-lg">
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-gutter-md px-gutter-md text-center sm:px-gutter-lg lg:px-gutter-xl">
        <h2 className="text-balance font-display text-display-lg-mobile text-white md:text-display-lg">
          Ready to Move?
        </h2>
        <p className="max-w-prose text-pretty font-body text-body-md text-primary-95 sm:text-body-lg">
          Discover a simpler way to travel around your city.
        </p>
        <div className="flex w-full max-w-md flex-col items-stretch justify-center gap-3 pt-gutter-sm sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-gutter-md">
          <a
            href="#book"
            className="inline-flex w-full items-center justify-center rounded bg-white px-6 py-3.5 font-label text-label-lg text-dark-charcoal transition-colors hover:bg-soft-green sm:w-auto"
          >
            Book a Ride
          </a>
          <a
            href="#download"
            className="inline-flex w-full items-center justify-center rounded bg-accent-lime px-6 py-3.5 font-label text-label-lg text-dark-charcoal transition-colors hover:bg-primary-90 sm:w-auto"
          >
            Download the App
          </a>
        </div>
      </div>
    </section>
  )
}
