import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Icon } from '../components/Icon'
import { Logo } from '../components/Logo'
import { images } from '../data/content'

const cities = [
  'Addis Ababa',
  'Adama',
  'Hawassa',
  'Bahir Dar',
  'Mekelle',
  'Dire Dawa',
  'Jimma',
  'Bishoftu',
] as const

const reasons = [
  {
    title: 'Drive and earn when you like',
    body: 'Earn during evenings and weekends, or drive more often — it’s up to you across Addis and regional cities.',
  },
  {
    title: 'A reliable source of earnings',
    body: 'Receive ride requests from Joy Ride’s growing rider base whenever you’re online.',
  },
  {
    title: 'Transparent weekly payouts',
    body: 'Get your net earnings in ETB at the end of each week, with clear fees shown in the app.',
  },
] as const

const steps = [
  {
    title: 'Register online',
    body: 'Tell us which Ethiopian city you’d like to drive in. We’ll SMS and email you the next steps.',
  },
  {
    title: 'Upload your documents',
    body: 'Add a photo of your valid Ethiopian driving licence and vehicle papers.',
  },
  {
    title: 'Get a car',
    body: 'Use your own car, or rent from a Joy Ride trusted partner if you don’t own one yet.',
  },
] as const

const faqs = [
  {
    q: 'Can I drive with Joy Ride in my city?',
    a: 'Joy Ride is live in Addis Ababa and expanding to Adama, Hawassa, Bahir Dar, Mekelle, Dire Dawa and more. Choose your city when you register.',
  },
  {
    q: 'How do I start driving with Joy Ride?',
    a: 'Register on this page with your email, phone (+251), and city. Then upload documents in the driver app and go online.',
  },
  {
    q: 'What if I don’t have a car?',
    a: 'You can rent a vehicle from Joy Ride’s trusted partners in Addis Ababa and selected cities.',
  },
  {
    q: 'What are the smartphone requirements?',
    a: 'A recent Android or iPhone with mobile data is enough to run the Joy Ride Driver app.',
  },
  {
    q: 'When do I get my earnings?',
    a: 'Payouts are weekly in ETB to your Ethiopian bank account or TeleBirr, excluding the commission fee shown in the app.',
  },
] as const

export function DriverSignup() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('Addis Ababa')
  const [cityOpen, setCityOpen] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [faqOpen, setFaqOpen] = useState<number | null>(0)
  const [done, setDone] = useState<string | null>(null)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!agreed) return
    setDone(
      `Thanks! We registered +251 ${phone} for ${city}. Check ${email || 'your email'} and SMS for next steps.`,
    )
  }

  return (
    <div className="flex min-h-svh flex-col overflow-x-clip bg-light-surface font-body text-light-on-surface antialiased">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 text-white backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-gutter-lg lg:px-gutter-xl">
          <Logo onClick={() => navigate('/')} />
          <div className="flex items-center gap-3 sm:gap-4">
            <Link to="/" className="hidden font-label text-label-md text-white/80 hover:text-white sm:inline">
              Support
            </Link>
            <a
              href="#apply"
              className="inline-flex rounded-full bg-white px-4 py-2 font-label text-label-md text-black"
            >
              Register
            </a>
          </div>
        </div>
      </header>

      {/* Hero — Bolt-style */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.55), rgba(0,0,0,0.75)), url(${images.drive})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="mx-auto max-w-7xl px-4 pb-28 pt-12 text-center sm:px-gutter-lg sm:pb-40 sm:pt-20 lg:px-gutter-xl">
          <h1 className="m-0 text-balance font-display text-display-lg-mobile md:text-display-lg">
            Make money driving with Joy Ride
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-pretty font-body text-body-md text-white/90 sm:text-body-lg">
            Become a Joy Ride driver partner, set your schedule, and earn money driving across
            Ethiopia.
          </p>
        </div>

        {/* Apply card overlapping hero */}
        <div id="apply" className="relative z-10 mx-auto -mb-8 w-full max-w-lg px-4 sm:px-gutter-lg">
          <div className="rounded-t-3xl bg-white p-5 text-left text-light-on-surface shadow-xl sm:p-8">
            <h2 className="m-0 font-headline text-headline-md text-light-on-surface">Become a driver</h2>
            <form className="mt-6 space-y-4" onSubmit={onSubmit}>
              <label className="block">
                <span className="mb-1.5 block font-label text-label-md text-light-on-surface-variant">
                  Email address
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-light-outline-variant bg-light-surface px-4 py-3.5 font-body text-body-md outline-none focus:border-light-primary"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block font-label text-label-md text-light-on-surface-variant">
                  Mobile phone
                </span>
                <div className="flex items-center gap-2 rounded-xl border border-light-outline-variant bg-light-surface px-3 py-3.5">
                  <span className="shrink-0 font-label text-label-md">🇪🇹 +251</span>
                  <input
                    type="tel"
                    required
                    placeholder="9XX XXX XXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="min-w-0 flex-1 border-0 bg-transparent font-body text-body-md outline-none"
                  />
                </div>
              </label>

              <div className="relative">
                <span className="mb-1.5 block font-label text-label-md text-light-on-surface-variant">
                  City
                </span>
                <button
                  type="button"
                  className="flex w-full items-center justify-between rounded-xl border border-light-outline-variant bg-light-surface px-4 py-3.5 text-left font-body text-body-md"
                  onClick={() => setCityOpen((v) => !v)}
                  aria-expanded={cityOpen}
                >
                  {city}
                  <Icon name="expand_more" className="text-title-md" />
                </button>
                {cityOpen ? (
                  <ul className="absolute z-20 mt-1 max-h-56 w-full overflow-auto rounded-xl border border-light-outline-variant bg-white py-1 shadow-lg">
                    {cities.map((c) => (
                      <li key={c}>
                        <button
                          type="button"
                          className="w-full px-4 py-2.5 text-left font-body text-body-sm hover:bg-soft-green"
                          onClick={() => {
                            setCity(c)
                            setCityOpen(false)
                          }}
                        >
                          {c}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <label className="flex items-start gap-3 pt-1">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1"
                  required
                />
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  I agree to Joy Ride’s Terms of Service and Privacy Policy for drivers in Ethiopia.
                </span>
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-accent-lime px-6 py-3.5 font-label text-label-lg text-dark-charcoal transition hover:brightness-95"
              >
                Register as a driver
              </button>

              {done ? (
                <p className="rounded-xl bg-light-primary-container p-4 font-body text-body-sm text-light-on-primary-container">
                  {done}
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </section>

      <main className="flex-1 bg-white pt-16">
        <section className="mx-auto max-w-7xl px-gutter-md py-section-md sm:px-gutter-lg lg:px-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg">
            Why become a Joy Ride driver?
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {reasons.map((r) => (
              <article key={r.title}>
                <h3 className="font-title text-title-md">{r.title}</h3>
                <p className="mt-2 font-body text-body-md text-light-on-surface-variant">{r.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-light-outline-variant bg-light-surface-container-low">
          <div className="mx-auto max-w-7xl px-gutter-md py-section-md sm:px-gutter-lg lg:px-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg">Get started</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {steps.map((s, i) => (
                <article key={s.title} className="rounded-2xl bg-white p-6 shadow-sm">
                  <p className="font-label text-label-md text-light-primary">Step {i + 1}</p>
                  <h3 className="mt-2 font-title text-title-md">{s.title}</h3>
                  <p className="mt-2 font-body text-body-md text-light-on-surface-variant">{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-gutter-md py-section-md sm:px-gutter-lg lg:px-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg">
            How the Joy Ride Driver app works
          </h2>
          <ol className="mt-8 list-decimal space-y-4 pl-5 font-body text-body-md text-light-on-surface-variant">
            <li>
              <strong className="text-light-on-surface">Accept a ride request:</strong> The app finds
              passengers for you when you’re online.
            </li>
            <li>
              <strong className="text-light-on-surface">Pick up your passenger:</strong> Use in-app
              navigation to the pickup point.
            </li>
            <li>
              <strong className="text-light-on-surface">Drive to the destination:</strong> Follow
              directions and local traffic rules.
            </li>
            <li>Repeat to earn more money in ETB.</li>
          </ol>
        </section>

        <section className="border-t border-light-outline-variant bg-white">
          <div className="mx-auto max-w-3xl px-gutter-md py-section-md sm:px-gutter-lg">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg">
              Frequently asked questions from drivers
            </h2>
            <div className="mt-8">
              {faqs.map((f, i) => (
                <div key={f.q} className="border-b border-light-outline-variant">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-5 text-left font-title text-title-md"
                    aria-expanded={faqOpen === i}
                    onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  >
                    {f.q}
                    <Icon name={faqOpen === i ? 'expand_less' : 'expand_more'} className="text-title-md" />
                  </button>
                  {faqOpen === i ? (
                    <p className="m-0 pb-5 font-body text-body-md text-light-on-surface-variant">{f.a}</p>
                  ) : null}
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <a
                href="#apply"
                className="inline-flex rounded-full bg-accent-lime px-8 py-3.5 font-label text-label-lg text-dark-charcoal"
              >
                Apply to drive
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
