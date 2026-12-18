import { Icon } from '../Icon'
import { StoreButtons } from '../StoreButtons'

export function AppShowcase() {
  return (
    <section className="overflow-hidden bg-gradient-to-b from-soft-green via-primary-95 to-secondary-green py-section-md lg:py-section-lg">
      <div className="mx-auto max-w-7xl px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="mx-auto mb-gutter-xl flex max-w-2xl flex-col items-center gap-gutter-md text-center lg:mb-section-md">
          <h2 className="font-headline text-headline-lg-mobile text-dark-charcoal text-balance md:text-headline-lg">
            Move Smarter with the Future of Ride-Hailing
          </h2>
          <p className="max-w-prose text-pretty font-body text-body-md text-dark-charcoal sm:text-body-lg">
            Book rides instantly, connect with nearby drivers and enjoy convenient transportation
            through one simple platform.
          </p>
        </div>

        <div className="relative mx-auto flex max-w-4xl flex-col items-center">
          <div className="animate-float absolute left-4 top-12 z-20 hidden items-center gap-3 rounded-lg border border-light-outline-variant bg-light-surface px-4 py-3 shadow-md lg:flex">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-light-primary-container text-light-primary">
              <Icon name="check_circle" className="text-title-md" />
            </span>
            <div>
              <p className="font-label text-label-md text-light-on-surface">Ride Confirmed</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Driver arriving in 3 min
              </p>
            </div>
          </div>

          <div className="animate-float-delayed absolute right-6 top-20 z-20 hidden items-center gap-2.5 rounded-full border border-light-outline-variant bg-light-surface px-4 py-2.5 shadow-md lg:flex">
            <Icon name="verified_user" className="text-title-md text-light-primary" />
            <span className="font-label text-label-md text-light-on-surface">Verified Driver</span>
          </div>

          <div className="animate-float absolute bottom-24 left-8 z-20 hidden items-center gap-2.5 rounded-full border border-light-outline-variant bg-light-surface px-4 py-2.5 shadow-md lg:flex">
            <span
              role="status"
              aria-label="Active location"
              className="inline-block h-2.5 w-2.5 rounded-full bg-secondary-green"
            />
            <span className="font-label text-label-md text-light-on-surface">Bole, Addis Ababa</span>
          </div>

          <div className="animate-float-delayed absolute bottom-16 right-4 z-20 hidden items-center gap-3 rounded-lg border border-light-outline-variant bg-light-surface px-4 py-3 shadow-md lg:flex">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent-lime text-dark-charcoal">
              <Icon name="download" className="text-title-md" />
            </span>
            <div>
              <p className="font-label text-label-md text-light-on-surface">Trip Status</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">Live route active</p>
            </div>
          </div>

          <div className="animate-phone-rise relative z-10 w-full max-w-[340px] rounded-2xl border border-dark-charcoal bg-dark-charcoal p-3 shadow-xl">
            <div className="flex flex-col overflow-hidden rounded-xl bg-light-surface">
              <div className="border-b border-light-outline-variant bg-light-surface px-4 pb-3 pt-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-mono-sm text-light-on-surface">09:41</span>
                  <div className="h-1.5 w-16 rounded-full bg-light-outline-variant" aria-hidden="true" />
                  <Icon name="signal_cellular_alt" className="text-label-md text-light-on-surface" />
                </div>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  Good morning, Selam
                </p>
                <p className="font-title text-title-md text-light-on-surface">Bole Medhanialem</p>
              </div>

              <div className="relative flex h-36 flex-col justify-between overflow-hidden bg-light-primary-container p-3">
                <svg
                  className="absolute inset-0 h-full w-full opacity-40"
                  viewBox="0 0 320 144"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M0 36H320M0 96H320M72 0V144M210 0V144" stroke="#176B45" strokeWidth="1.5" />
                  <path
                    d="M58 104C110 104 132 48 238 48"
                    stroke="#176B45"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cx="58" cy="104" r="6" fill="#176B45" />
                  <circle cx="238" cy="48" r="6" fill="#000000" />
                </svg>
                <div className="relative z-10 self-end rounded-full border border-light-outline-variant bg-light-surface px-2.5 py-1">
                  <span className="font-label text-label-sm text-light-primary">3 min away</span>
                </div>
                <div className="relative z-10 flex items-center gap-2 rounded border border-light-outline-variant bg-light-surface px-3 py-2">
                  <Icon name="search" className="text-title-md text-light-primary" />
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    To: Meskel Square
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 bg-light-surface p-4">
                <div className="flex items-center justify-between rounded border border-light-primary bg-light-primary-container p-2.5">
                  <div className="flex items-center gap-2.5">
                    <Icon name="directions_car" className="text-title-lg text-light-primary" />
                    <div>
                      <p className="font-label text-label-md text-light-on-surface">Economy</p>
                      <p className="font-label text-label-sm text-light-on-surface-variant">4 min</p>
                    </div>
                  </div>
                  <span className="font-label text-label-sm text-light-on-primary-container">
                    Est. fare
                  </span>
                </div>

                <div className="flex items-center justify-between rounded border border-light-outline-variant bg-light-surface-container-low p-2.5">
                  <div className="flex items-center gap-2.5">
                    <Icon name="local_taxi" className="text-title-lg text-light-on-surface" />
                    <div>
                      <p className="font-label text-label-md text-light-on-surface">Comfort</p>
                      <p className="font-label text-label-sm text-light-on-surface-variant">6 min</p>
                    </div>
                  </div>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Est. fare
                  </span>
                </div>

                <button
                  type="button"
                  className="mt-1 w-full rounded bg-light-primary py-3 font-label text-label-md text-light-on-primary transition-colors hover:bg-secondary-30"
                >
                  Book a ride
                </button>
              </div>
            </div>
          </div>

          <StoreButtons className="mt-gutter-xl" />
        </div>
      </div>
    </section>
  )
}
