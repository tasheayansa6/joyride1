import { rideServices } from '../../data/content'
import { Icon } from '../Icon'

export function RideServices() {
  return (
    <section id="services" className="bg-light-surface py-section-md lg:py-section-lg">
      <div className="mx-auto max-w-7xl px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="mb-gutter-xl flex flex-col justify-between gap-3 md:flex-row md:items-end md:gap-gutter-md">
          <h2 className="max-w-xl text-balance font-headline text-headline-lg-mobile text-light-on-surface md:text-headline-lg">
            Find the Right Ride for Every Journey
          </h2>
          <p className="max-w-md font-body text-body-md text-light-on-surface-variant">
            Transparent fare estimates shown in the app before you confirm your pickup.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-4">
          {rideServices.map((service) => (
            <article
              key={service.title}
              className="flex h-full flex-col overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface transition-colors hover:border-light-primary"
            >
              <div className="h-44 overflow-hidden bg-light-surface-container-low">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-gutter-md p-5">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-title text-title-lg text-light-on-surface">{service.title}</h3>
                    <Icon name={service.icon} className="text-title-lg text-light-primary" />
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {service.description}
                  </p>
                </div>
                <span className="font-label text-label-sm text-light-primary">{service.note}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
