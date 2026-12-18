import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { images } from '../../data/content'
import { Icon } from '../Icon'

export type BookMode = 'request' | 'reserve' | 'prices'

export const BOOK_EVENT = 'joyride:book'

export function Hero() {
  const [pickup, setPickup] = useState('')
  const [destination, setDestination] = useState('')
  const [feedback, setFeedback] = useState<string | null>(null)
  const pickupRef = useRef<HTMLInputElement>(null)

  const pickupValue = useRef(pickup)
  const destinationValue = useRef(destination)
  pickupValue.current = pickup
  destinationValue.current = destination

  function showPreview(mode: 'price' | 'reserve') {
    const from = pickupValue.current.trim() || 'Bole Medhanialem'
    const to = destinationValue.current.trim() || 'Meskel Square'
    setFeedback(
      mode === 'price'
        ? `Route preview: ${from} to ${to}. Open the Joy Ride app to view Economy, Comfort, and Premium fare estimates.`
        : `Scheduled pickup preview: ${from} to ${to}. Reserve your ride up to 30 days ahead in the Joy Ride app.`,
    )
  }

  function applyBookMode(mode: BookMode) {
    if (mode === 'prices') {
      showPreview('price')
      pickupRef.current?.focus()
      return
    }
    if (mode === 'reserve') {
      showPreview('reserve')
      pickupRef.current?.focus()
      return
    }
    setFeedback(
      'Enter pickup and destination, then choose See prices or Reserve a ride to continue.',
    )
    pickupRef.current?.focus()
  }

  const applyBookModeRef = useRef(applyBookMode)
  applyBookModeRef.current = applyBookMode

  useEffect(() => {
    function onBook(e: Event) {
      const detail = (e as CustomEvent<{ mode?: BookMode }>).detail
      if (!detail?.mode) return
      applyBookModeRef.current(detail.mode)
    }

    window.addEventListener(BOOK_EVENT, onBook)
    return () => window.removeEventListener(BOOK_EVENT, onBook)
  }, [])

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '')
    if (hash === 'book-reserve') applyBookModeRef.current('reserve')
    else if (hash === 'book-prices') applyBookModeRef.current('prices')
    else if (hash === 'book' || hash === 'book-request') applyBookModeRef.current('request')
  }, [])

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    applyBookMode('request')
  }

  return (
    <section id="book" className="bg-light-surface py-8 sm:py-section-md lg:py-section-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-section-md">
          <div className="animate-fade-up flex min-w-0 flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-3 sm:gap-gutter-md">
              <h1 className="text-balance font-display text-display-lg-mobile text-light-on-surface md:text-display-lg">
                Your city. Your ride. Your way.
              </h1>
              <p className="max-w-prose text-pretty font-body text-body-md text-light-on-surface-variant sm:text-body-lg">
                Get where you need to go with safe, reliable and affordable rides. Book your journey
                in just a few simple steps.
              </p>
            </div>

            <form
              id="hero-booking-form"
              className="flex w-full max-w-md flex-col gap-gutter-md"
              onSubmit={handleSubmit}
            >
              <div className="relative flex flex-col gap-gutter-sm">
                <div
                  className="pointer-events-none absolute bottom-8 left-5 top-8 z-10 w-px bg-light-outline"
                  aria-hidden="true"
                />

                <label className="block">
                  <span className="sr-only font-label text-label-md">Pickup location</span>
                  <div className="flex items-center gap-3 rounded border border-light-outline-variant bg-light-surface-container-low px-4 py-3.5 transition-colors focus-within:border-light-primary focus-within:bg-light-surface">
                    <Icon
                      name="radio_button_checked"
                      className="relative z-20 bg-light-surface-container-low text-title-md text-light-on-surface"
                    />
                    <input
                      ref={pickupRef}
                      type="text"
                      value={pickup}
                      onChange={(event) => setPickup(event.target.value)}
                      placeholder="Enter your pickup location"
                      className="w-full border-0 bg-transparent p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="sr-only font-label text-label-md">Destination</span>
                  <div className="flex items-center gap-3 rounded border border-light-outline-variant bg-light-surface-container-low px-4 py-3.5 transition-colors focus-within:border-light-primary focus-within:bg-light-surface">
                    <Icon
                      name="stop_circle"
                      filled
                      className="relative z-20 bg-light-surface-container-low text-title-md text-light-primary"
                    />
                    <input
                      type="text"
                      value={destination}
                      onChange={(event) => setDestination(event.target.value)}
                      placeholder="Enter your destination"
                      className="w-full border-0 bg-transparent p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
                    />
                  </div>
                </label>
              </div>

              <div className="flex flex-col gap-3 pt-gutter-xs sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  id="book-see-prices"
                  onClick={() => showPreview('price')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded bg-light-secondary px-6 py-3.5 text-light-on-secondary transition-colors hover:bg-dark-charcoal active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary sm:w-auto"
                >
                  <span className="font-label text-label-lg">See prices</span>
                </button>
                <button
                  type="button"
                  id="book-reserve"
                  onClick={() => showPreview('reserve')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded bg-light-surface-container px-6 py-3.5 text-light-on-surface transition-colors hover:bg-light-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary sm:w-auto"
                >
                  <Icon name="schedule" className="text-title-md" />
                  <span className="font-label text-label-lg">Reserve a ride</span>
                </button>
              </div>

              {feedback ? (
                <div className="rounded border border-light-outline-variant bg-light-primary-container p-4 text-light-on-primary-container">
                  <p className="font-body text-body-sm">{feedback}</p>
                </div>
              ) : null}

              <p className="font-label text-label-md text-light-on-surface-variant">
                Simple booking. Reliable journeys.
              </p>
            </form>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-low">
              <img
                src={images.hero}
                alt="Professional Ethiopian driver welcoming a passenger into a modern sedan on a sunlit Addis Ababa street"
                width={1600}
                height={1200}
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/3] h-auto w-full object-cover sm:aspect-auto sm:h-96 lg:h-[520px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
