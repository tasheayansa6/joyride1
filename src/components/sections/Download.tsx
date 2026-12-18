import { Icon } from '../Icon'
import { StoreButtons } from '../StoreButtons'

export function Download() {
  return (
    <section id="download" className="bg-light-surface py-section-md lg:py-section-lg">
      <div className="mx-auto max-w-7xl px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="mx-auto mb-gutter-xl flex max-w-2xl flex-col items-center gap-gutter-md text-center">
          <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface md:text-headline-lg">
            Your Next Ride Is Just a Tap Away.
          </h2>
          <StoreButtons className="pt-gutter-xs" playVariant="green" />
        </div>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-gutter-xl md:grid-cols-2">
          <div className="flex flex-col items-center gap-gutter-md rounded-xl border border-light-outline-variant bg-soft-green p-6 sm:p-8">
            <span className="font-label text-label-md text-light-on-primary-container">
              Passenger App
            </span>
            <div className="w-full max-w-[280px] rounded-2xl bg-dark-charcoal p-2.5 shadow-lg">
              <div className="flex flex-col gap-3 rounded-xl bg-light-surface p-4">
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-md text-light-on-surface">Home</span>
                  <Icon name="person" className="text-title-md text-light-primary" />
                </div>
                <div className="flex flex-col gap-2 rounded border border-light-outline-variant bg-light-surface-container-low p-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-light-primary" aria-hidden="true" />
                    <span className="font-body text-body-sm text-light-on-surface">
                      Pickup: Kazanchis
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-sm bg-black" aria-hidden="true" />
                    <span className="font-body text-body-sm text-light-on-surface">
                      To: Bole Airport
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded bg-light-primary-container p-2.5">
                  <span className="font-label text-label-md text-light-on-primary-container">
                    Comfort • Selected
                  </span>
                  <Icon name="check_circle" className="text-title-md text-light-primary" />
                </div>
                <div className="rounded bg-light-primary py-2.5 text-center font-label text-label-md text-light-on-primary">
                  Booking Confirmed
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-gutter-md rounded-xl border border-light-outline-variant bg-light-surface-container-low p-6 sm:p-8">
            <span className="font-label text-label-md text-light-on-surface">Driver App</span>
            <div className="w-full max-w-[280px] rounded-2xl bg-dark-charcoal p-2.5 shadow-lg">
              <div className="flex flex-col gap-3 rounded-xl bg-light-surface p-4">
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-md text-light-on-surface">
                    Driver Dashboard
                  </span>
                  <span className="rounded-full bg-light-primary-container px-2.5 py-0.5 font-label text-label-sm text-light-on-primary-container">
                    Online
                  </span>
                </div>
                <div className="flex items-center justify-between rounded border border-light-outline-variant bg-light-surface-container-low p-3">
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      Today&apos;s overview
                    </p>
                    <p className="font-title text-title-md text-light-on-surface">Earnings Summary</p>
                  </div>
                  <Icon
                    name="account_balance_wallet"
                    className="text-title-lg text-light-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5 rounded border border-light-primary bg-light-primary-container p-3">
                  <p className="font-label text-label-md text-light-on-primary-container">
                    New Ride Request
                  </p>
                  <p className="font-body text-body-sm text-light-on-primary-container">
                    Piassa → Bole • 1.4 km away
                  </p>
                </div>
                <div className="flex items-center justify-center gap-1.5 rounded bg-black py-2.5 text-center font-label text-label-md text-white">
                  <Icon name="navigation" className="text-title-md" />
                  <span>Start Navigation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
