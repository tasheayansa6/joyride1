type LogoProps = {
  className?: string
  textClassName?: string
  onClick?: () => void
}

export function Logo({ className = '', textClassName = 'text-white', onClick }: LogoProps) {
  return (
    <a
      href="#top"
      onClick={(e) => {
        e.preventDefault()
        onClick?.()
      }}
      className={`inline-flex items-center gap-2.5 shrink-0 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${className}`}
    >
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect width="28" height="28" rx="7" fill="#176B45" />
        <path
          d="M8 18.5C8 13.8056 11.8056 10 16.5 10H20V13.5H16.5C13.7386 13.5 11.5 15.7386 11.5 18.5V20H8V18.5Z"
          fill="#FFFFFF"
        />
        <circle cx="19" cy="18.5" r="2.2" fill="#C8E66B" />
      </svg>
      <span className={`font-display text-title-lg tracking-tight ${textClassName}`}>
        Joy Ride
      </span>
    </a>
  )
}
