import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { AppShowcase } from './components/sections/AppShowcase'
import { Cities } from './components/sections/Cities'
import { Download } from './components/sections/Download'
import { Drive } from './components/sections/Drive'
import { FinalCTA } from './components/sections/FinalCTA'
import { Hero } from './components/sections/Hero'
import { HowItWorks } from './components/sections/HowItWorks'
import { RideServices } from './components/sections/RideServices'
import { Safety } from './components/sections/Safety'
import { Testimonials } from './components/sections/Testimonials'
import { DriverSignup } from './pages/DriverSignup'

function HomePage() {
  return (
    <div
      id="top"
      className="flex min-h-svh flex-col overflow-x-clip bg-light-surface font-body text-light-on-surface antialiased"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-accent-lime focus:px-4 focus:py-2 focus:font-label focus:text-label-md focus:text-dark-charcoal"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main" className="flex-1" tabIndex={-1}>
        <Hero />
        <AppShowcase />
        <RideServices />
        <HowItWorks />
        <Safety />
        <Cities />
        <Drive />
        <Download />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/driver" element={<DriverSignup />} />
        <Route path="/en/driver" element={<Navigate to="/driver" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
