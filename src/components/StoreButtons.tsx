import { Icon } from './Icon'

type StoreButtonsProps = {
  className?: string
  playVariant?: 'black' | 'green'
}

export function StoreButtons({ className = '', playVariant = 'black' }: StoreButtonsProps) {
  const playClasses =
    playVariant === 'green'
      ? 'bg-light-primary text-light-on-primary hover:bg-secondary-30'
      : 'bg-black text-white hover:bg-dark-charcoal'

  const playSub =
    playVariant === 'green' ? 'text-primary-95' : 'text-dark-on-surface-variant'

  return (
    <div className={`flex flex-wrap items-center justify-center gap-gutter-md ${className}`}>
      <a
        href="#download"
        className="inline-flex items-center gap-3 rounded bg-black px-5 py-3 text-white transition-colors hover:bg-dark-charcoal"
      >
        <Icon name="phone_iphone" className="text-headline-md" />
        <div className="text-left">
          <span className="block font-label text-label-sm text-dark-on-surface-variant">
            Download on the
          </span>
          <span className="block font-label text-label-lg text-white">App Store</span>
        </div>
      </a>
      <a
        href="#download"
        className={`inline-flex items-center gap-3 rounded px-5 py-3 transition-colors ${playClasses}`}
      >
        <Icon name="play_arrow" className="text-headline-md" />
        <div className="text-left">
          <span className={`block font-label text-label-sm ${playSub}`}>Get it on</span>
          <span className="block font-label text-label-lg text-white">Google Play</span>
        </div>
      </a>
    </div>
  )
}
