import { images, safetyFeatures } from '../../data/content'
import { Icon } from '../Icon'

export function Safety() {
  return (
    <section id="safety" className="bg-light-surface py-section-md lg:py-section-lg">
      <div className="mx-auto max-w-7xl px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12 lg:gap-section-md">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-low">
              <img
                src={images.safety}
                alt="Verified Ethiopian driver and passenger inside a clean modern vehicle"
                loading="lazy"
                decoding="async"
                className="h-72 w-full object-cover sm:h-96 lg:h-[440px]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-gutter-lg lg:col-span-6">
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface md:text-headline-lg">
              Every Journey Deserves Peace of Mind
            </h2>

            <ul className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
              {safetyFeatures.map((feature) => (
                <li
                  key={feature.label}
                  className={`flex items-center gap-3 rounded border border-light-outline-variant bg-light-surface-container-low p-4 ${
                    'wide' in feature && feature.wide ? 'sm:col-span-2' : ''
                  }`}
                >
                  <Icon name={feature.icon} className="text-title-lg text-light-primary" />
                  <span className="font-title text-title-md text-light-on-surface">
                    {feature.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
