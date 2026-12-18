import { Logo } from './Logo'

const columns = [
  {
    title: 'Company',
    links: [
      { href: '#about', label: 'About Us' },
      { href: '#drive', label: 'Careers' },
      { href: '#safety', label: 'Contact' },
    ],
  },
  {
    title: 'Passengers',
    links: [
      { href: '#book', label: 'Book a Ride' },
      { href: '#services', label: 'Ride Options' },
      { href: '#safety', label: 'Help Center' },
    ],
  },
  {
    title: 'Drivers',
    links: [
      { href: '#drive', label: 'Become a Driver' },
      { href: '#drive', label: 'Driver Requirements' },
      { href: '#safety', label: 'Driver Support' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '#', label: 'Privacy Policy' },
      { href: '#', label: 'Terms and Conditions' },
    ],
  },
] as const

export function Footer() {
  return (
    <footer className="border-t border-dark-charcoal bg-black py-section-md text-white">
      <div className="mx-auto max-w-7xl px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 gap-gutter-xl border-b border-dark-charcoal pb-gutter-xl md:grid-cols-12">
          <div className="flex flex-col gap-gutter-md md:col-span-4">
            <Logo />
            <p className="max-w-xs font-body text-body-sm text-dark-on-surface-variant">
              Modern, reliable ride-hailing built for everyday mobility across Ethiopia.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-gutter-lg sm:grid-cols-4 md:col-span-8">
            {columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-gutter-sm">
                <h3 className="font-title text-title-md text-white">{column.title}</h3>
                <ul className="flex flex-col gap-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="font-body text-body-sm text-dark-on-surface-variant transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-gutter-md pt-gutter-lg sm:flex-row">
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            © 2026 Joy Ride. All rights reserved.
          </p>
          <div className="flex items-center gap-gutter-md">
            <a
              href="#"
              aria-label="Joy Ride on X"
              className="text-dark-on-surface-variant transition-colors hover:text-white"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Joy Ride on Instagram"
              className="text-dark-on-surface-variant transition-colors hover:text-white"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Joy Ride on LinkedIn"
              className="text-dark-on-surface-variant transition-colors hover:text-white"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
