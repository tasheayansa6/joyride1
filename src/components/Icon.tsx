type IconProps = {
  name: string
  className?: string
  filled?: boolean
  'aria-hidden'?: boolean
}

export function Icon({
  name,
  className = '',
  filled = false,
  'aria-hidden': ariaHidden = true,
}: IconProps) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
      aria-hidden={ariaHidden}
    >
      {name}
    </span>
  )
}
