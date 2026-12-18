import { Link } from 'react-router-dom'
import { images } from '../../data/content'
import { Icon } from '../Icon'

export function Drive() {
  return (
    <section id="drive" className="bg-dark-charcoal py-section-md text-white lg:py-section-lg">
      <div className="mx-auto max-w-7xl px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12 lg:gap-section-md">
          <div className="flex flex-col gap-gutter-lg lg:col-span-6">
            <h2 className="text-balance font-headline text-headline-lg-mobile text-white md:text-headline-lg">
              Your Car. Your Time. Your Opportunity.
            </h2>
            <p className="max-w-prose text-pretty font-body text-body-md text-dark-on-surface-variant sm:text-body-lg">
              Join our driver community and connect with passengers looking for convenient
              transportation.
            </p>
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-gutter-md">
              <Link
                to="/driver"
                className="inline-flex w-full items-center justify-center rounded bg-accent-lime px-6 py-3.5 font-label text-label-lg text-dark-charcoal transition-colors hover:bg-primary-90 sm:w-auto"
              >
                Become a Driver
              </Link>
              <a
                href="#safety"
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-white underline underline-offset-4 transition-colors hover:text-accent-lime"
              >
                Learn More
                <Icon name="arrow_forward" className="text-title-md" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-dark-surface-container">
              <img
                src={images.drive}
                alt="Smiling Ethiopian driver standing beside his modern sedan"
                loading="lazy"
                decoding="async"
                className="h-72 w-full object-cover sm:h-96"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
