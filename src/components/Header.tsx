import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BOOK_EVENT, type BookMode } from './sections/Hero'
import { Icon } from './Icon'
import { Logo } from './Logo'

const primaryLinks = [
  { href: '#book', label: 'Ride', to: null },
  { href: '/driver', label: 'Drive', to: '/driver' },
  { href: '#services', label: 'Business', to: null },
  { href: '#about', label: 'About', to: null },
] as const

const subLinks = [
  { href: '#book-request', label: 'Request a ride', action: 'request' as const },
  { href: '#book-reserve', label: 'Reserve a ride', action: 'reserve' as const },
  { href: '#book-prices', label: 'See prices', action: 'prices' as const },
  { href: '#services', label: 'Explore ride options', action: 'explore' as const },
] as const

const languages = [
  { code: 'EN', label: 'English' },
  { code: 'አማ', label: 'አማርኛ' },
  { code: 'OM', label: 'Afaan Oromo' },
  { code: 'ትግ', label: 'ትግርኛ' },
] as const

function scrollToId(id: string) {
  const el = document.getElementById(id.replace(/^#/, ''))
  if (!el) return false
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return true
}

function dispatchBook(mode: BookMode) {
  window.dispatchEvent(new CustomEvent(BOOK_EVENT, { detail: { mode } }))
}

export function Header() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [lang, setLang] = useState<(typeof languages)[number]>(languages[0])
  const [toast, setToast] = useState<string | null>(null)
  const [auth, setAuth] = useState<'login' | null>(null)
  const [phone, setPhone] = useState('')
  const langRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(null), 4500)
    return () => window.clearTimeout(t)
  }, [toast])

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!langRef.current?.contains(e.target as Node)) setLangOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  function notify(message: string) {
    setToast(message)
  }

  function go(href: string, message?: string) {
    const ok = scrollToId(href)
    if (message) notify(message)
    else if (!ok) notify('Section coming soon.')
    setMenuOpen(false)
  }

  function handleSub(action: (typeof subLinks)[number]['action']) {
    setMenuOpen(false)
    if (action === 'explore') {
      scrollToId('#services')
      return
    }
    scrollToId('#book')
    window.setTimeout(() => dispatchBook(action), 350)
  }

  function submitAuth(e: FormEvent) {
    e.preventDefault()
    notify(
      `Log in code sent to +251 ${phone.trim() || '9X XXX XXXX'}. Check your SMS.`,
    )
    setAuth(null)
    setPhone('')
  }

  return (
    <header className="sticky top-0 z-50 w-full">
      {toast ? (
        <div
          role="status"
          className="border-b border-accent-lime/30 bg-dark-charcoal px-gutter-md py-2.5 text-center font-body text-body-sm text-white sm:px-gutter-lg"
        >
          {toast}
        </div>
      ) : null}

      <div className="bg-black text-white">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:gap-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <Logo
            onClick={() => {
              navigate('/')
              window.scrollTo({ top: 0, behavior: 'smooth' })
              notify('Welcome to Joy Ride — Ethiopia’s ride app.')
            }}
          />

          <nav aria-label="Primary navigation" className="hidden items-center gap-gutter-xl md:flex">
            {primaryLinks.map((link) =>
              link.to ? (
                <Link
                  key={link.label}
                  to={link.to}
                  className="font-label text-label-md text-white transition-colors hover:text-accent-lime"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-label text-label-md text-white transition-colors hover:text-accent-lime"
                  onClick={(e) => {
                    e.preventDefault()
                    const messages: Record<string, string> = {
                      Ride: 'Ride — book a trip across Addis Ababa & Ethiopia.',
                      Business: 'Business — rides for teams, clinics & guests.',
                      About: 'About — cities we serve across Ethiopia.',
                    }
                    go(link.href, messages[link.label])
                  }}
                >
                  {link.label}
                </a>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-gutter-lg md:flex">
            <div ref={langRef} className="relative">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 font-label text-label-md text-white transition-colors hover:text-accent-lime"
                aria-label="Language"
                aria-expanded={langOpen}
                onClick={() => setLangOpen((v) => !v)}
              >
                <Icon name="language" className="text-title-md" />
                <span>{lang.code}</span>
              </button>
              {langOpen ? (
                <ul
                  role="listbox"
                  className="absolute right-0 z-50 mt-2 min-w-[180px] overflow-hidden rounded-xl border border-dark-charcoal bg-white py-1 text-black shadow-lg"
                >
                  {languages.map((l) => (
                    <li key={l.code} role="option" aria-selected={l.code === lang.code}>
                      <button
                        type="button"
                        className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left font-body text-body-sm hover:bg-soft-green ${
                          l.code === lang.code ? 'font-semibold' : ''
                        }`}
                        onClick={() => {
                          setLang(l)
                          setLangOpen(false)
                          notify(`Language set to ${l.label}.`)
                        }}
                      >
                        <span>{l.label}</span>
                        <span className="text-light-on-surface-variant">{l.code}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <a
              href="#safety"
              className="font-label text-label-md text-white transition-colors hover:text-accent-lime"
              onClick={(e) => {
                e.preventDefault()
                go('#safety', 'Help & safety — tools that keep every Joy Ride trip secure.')
              }}
            >
              Help
            </a>
            <button
              type="button"
              className="font-label text-label-md text-white transition-colors hover:text-accent-lime"
              onClick={() => setAuth('login')}
            >
              Log in
            </button>
            <Link
              to="/driver"
              className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2 font-label text-label-md text-black transition-colors hover:bg-soft-green"
            >
              Sign up
            </Link>
          </div>

          <div className="flex items-center gap-gutter-sm md:hidden">
            <Link
              to="/driver"
              className="inline-flex items-center justify-center rounded-full bg-white px-3.5 py-1.5 font-label text-label-sm text-black"
            >
              Sign up
            </Link>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-dark-charcoal text-white transition-colors hover:bg-light-primary"
            >
              <Icon name={menuOpen ? 'close' : 'menu'} className="text-title-lg" />
            </button>
          </div>
        </div>
      </div>

      <div className="border-b border-light-outline-variant bg-light-surface">
        <div className="mx-auto flex h-11 max-w-7xl items-center gap-3 px-4 sm:h-12 sm:gap-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <a
            href="#book"
            className="shrink-0 font-title text-title-md text-light-on-surface"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('#book')
              window.setTimeout(() => dispatchBook('request'), 350)
            }}
          >
            Ride
          </a>
          <nav
            aria-label="Ride sub-navigation"
            className="flex min-w-0 flex-1 items-center gap-4 overflow-x-auto overscroll-x-contain [-webkit-overflow-scrolling:touch] [-ms-overflow-style:none] [scrollbar-width:none] sm:justify-end sm:gap-gutter-lg [&::-webkit-scrollbar]:hidden"
          >
            {subLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="shrink-0 whitespace-nowrap font-body text-body-sm text-light-on-surface-variant transition-colors hover:text-light-on-surface"
                onClick={(e) => {
                  e.preventDefault()
                  handleSub(link.action)
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-dark-charcoal bg-black px-gutter-md py-gutter-lg text-white md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-md">
            {primaryLinks.map((link) =>
              link.to ? (
                <Link
                  key={link.label}
                  to={link.to}
                  className="py-1 font-title text-title-md text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="py-1 font-title text-title-md text-white"
                  onClick={(e) => {
                    e.preventDefault()
                    go(link.href, `${link.label} section opened.`)
                  }}
                >
                  {link.label}
                </a>
              ),
            )}
            <div className="flex flex-col gap-gutter-sm border-t border-dark-charcoal pt-gutter-md">
              {subLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-body text-body-sm text-dark-on-surface-variant"
                  onClick={(e) => {
                    e.preventDefault()
                    handleSub(link.action)
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3 border-t border-dark-charcoal pt-gutter-md">
              <button
                type="button"
                className="font-label text-label-md text-white"
                onClick={() => {
                  setMenuOpen(false)
                  setLangOpen(true)
                }}
              >
                Language: {lang.code}
              </button>
              <button
                type="button"
                className="font-label text-label-md text-white"
                onClick={() => {
                  setMenuOpen(false)
                  go('#safety', 'Help opened.')
                }}
              >
                Help
              </button>
              <button
                type="button"
                className="font-label text-label-md text-white"
                onClick={() => {
                  setMenuOpen(false)
                  setAuth('login')
                }}
              >
                Log in
              </button>
            </div>
          </nav>
        </div>
      ) : null}

      {auth ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-title"
          onClick={() => setAuth(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 text-light-on-surface shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="auth-title" className="m-0 font-display text-title-lg">
              Log in to Joy Ride
            </h2>
            <p className="mt-2 font-body text-body-sm text-light-on-surface-variant">
              Enter your Ethiopian mobile number. We&apos;ll text a one-time code.
            </p>
            <form className="mt-6" onSubmit={submitAuth}>
              <label className="block">
                <span className="sr-only">Phone</span>
                <div className="flex items-center gap-2 rounded-xl border border-light-outline-variant px-3 py-3">
                  <span className="font-label text-label-md">🇪🇹 +251</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9XX XXX XXX"
                    className="min-w-0 flex-1 border-0 bg-transparent font-body text-body-md outline-none"
                    required
                  />
                </div>
              </label>
              <div className="mt-5 flex gap-3">
                <button
                  type="submit"
                  className="flex-1 rounded-full bg-light-secondary px-4 py-3 font-label text-label-md text-white"
                >
                  Send code
                </button>
                <button
                  type="button"
                  className="rounded-full border border-light-outline px-4 py-3 font-label text-label-md"
                  onClick={() => setAuth(null)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </header>
  )
}
