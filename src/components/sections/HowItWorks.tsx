import { howItWorks } from '../../data/content'
import { Icon } from '../Icon'

export function HowItWorks() {
  return (
    <section className="border-y border-light-outline-variant bg-light-surface-container-low py-section-md lg:py-section-lg">
      <div className="mx-auto max-w-7xl px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <h2 className="mb-gutter-xl text-balance font-headline text-headline-lg-mobile text-light-on-surface md:text-headline-lg">
          Your Journey in Three Simple Steps
        </h2>

        <div className="grid grid-cols-1 gap-gutter-xl md:grid-cols-3">
          {howItWorks.map((item) => (
            <div key={item.step} className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                <span
                  role="status"
                  className="inline-flex items-center justify-center rounded-full bg-light-primary-container px-3 py-1 text-light-on-primary-container"
                >
                  <span className="font-mono text-mono-sm">{item.step}</span>
                </span>
                <Icon name={item.icon} className="text-headline-md text-light-primary" />
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface">{item.title}</h3>
              <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
