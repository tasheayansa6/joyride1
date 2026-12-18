export const images = {
  hero: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1600&q=80',
  economy:
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80',
  comfort:
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
  premium:
    'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?auto=format&fit=crop&w=800&q=80',
  scheduled:
    'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
  safety:
    'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80',
  cities: '/cities-addis.jpg',
  drive:
    'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
} as const

export const rideServices = [
  {
    title: 'Economy',
    description: 'Affordable rides for everyday transportation.',
    icon: 'directions_car',
    image: images.economy,
    alt: 'Modern compact hatchback for Economy rides',
    note: 'Est. fare shown in app',
  },
  {
    title: 'Comfort',
    description: 'Extra comfort for your daily journeys.',
    icon: 'airline_seat_recline_extra',
    image: images.comfort,
    alt: 'Midsize sedan for Comfort rides',
    note: 'Est. fare shown in app',
  },
  {
    title: 'Premium',
    description: 'Premium vehicles for a refined experience.',
    icon: 'workspace_premium',
    image: images.premium,
    alt: 'Executive black sedan for Premium rides',
    note: 'Est. fare shown in app',
  },
  {
    title: 'Scheduled Rides',
    description: 'Arrange your journey in advance.',
    icon: 'calendar_clock',
    image: images.scheduled,
    alt: 'Airport departure for Scheduled Rides',
    note: 'Reserve ahead in app',
  },
] as const

export const howItWorks = [
  {
    step: 'Step 01',
    icon: 'pin_drop',
    title: 'Set Your Destination',
    description: 'Enter your pickup location and destination.',
  },
  {
    step: 'Step 02',
    icon: 'directions_car',
    title: 'Choose Your Ride',
    description: 'Compare available ride options and select your preferred vehicle.',
  },
  {
    step: 'Step 03',
    icon: 'route',
    title: 'Enjoy Your Journey',
    description: 'Meet your driver and travel comfortably to your destination.',
  },
] as const

export const safetyFeatures = [
  { icon: 'verified_user', label: 'Verified drivers' },
  { icon: 'share_location', label: 'Trip tracking' },
  { icon: 'receipt_long', label: 'Transparent fares' },
  { icon: 'support_agent', label: 'Customer support' },
  { icon: 'payments', label: 'Convenient digital payments', wide: true },
] as const

export const cities = [
  { name: 'Addis Ababa', primary: true },
  { name: 'Bishoftu', primary: false },
  { name: 'Adama', primary: false },
  { name: 'Hawassa', primary: false },
  { name: 'Dire Dawa', primary: false },
] as const

export const testimonials = [
  {
    quote:
      'Booking a morning ride to Bole takes seconds, and seeing the fare upfront makes daily commuting simple.',
    name: 'Dawit T. (Placeholder)',
    role: 'Daily Commuter • Illustrative',
  },
  {
    quote:
      'Scheduling an early airport pickup the night before gives me peace of mind whenever I travel.',
    name: 'Hanna M. (Placeholder)',
    role: 'Frequent Traveler • Illustrative',
  },
  {
    quote:
      'Clean vehicles and clear pickup points make moving between meetings across the city effortless.',
    name: 'Yonas B. (Placeholder)',
    role: 'Business Rider • Illustrative',
  },
] as const
