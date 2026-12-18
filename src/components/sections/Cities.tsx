import { cities, images } from '../../data/content'
import { Icon } from '../Icon'

export function Cities() {
  return (
    <section
      id="about"
      className="border-t border-light-outline-variant bg-light-surface-container-low py-section-md lg:py-section-lg"
    >
      <div className="mx-auto max-w-7xl px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-md lg:col-span-5">
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface md:text-headline-lg">
              Moving Ethiopia, One Ride at a Time.
            </h2>
            <p className="text-pretty font-body text-body-md text-light-on-surface-variant sm:text-body-lg">
              Bringing convenient transportation experiences closer to everyday life.
            </p>

            <div className="flex flex-col gap-gutter-sm pt-gutter-sm">
              <p className="font-label text-label-sm text-light-on-surface-variant">
                Target expansion locations
              </p>
              <div className="flex flex-wrap gap-gutter-sm">
                {cities.map((city) => (
                  <span
                    key={city.name}
                    className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface px-3.5 py-2 font-label text-label-md text-light-on-surface"
                  >
                    <span className="h-2 w-2 rounded-full bg-light-primary" aria-hidden="true" />
                    {city.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-md lg:col-span-7">
            <div className="relative overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface">
              <img
                src={images.cities}
                alt="Addis Ababa boulevard with light rail and modern skyline"
                className="h-64 w-full object-cover sm:h-80"
              />
              <div className="border-t border-light-outline-variant bg-light-surface p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <div className="flex items-center gap-2">
                    <Icon name="map" className="text-title-lg text-light-primary" />
                    <span className="font-title text-title-md text-light-on-surface">
                      Ethiopia Corridor Roadmap
                    </span>
                  </div>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Planned city rollout
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
