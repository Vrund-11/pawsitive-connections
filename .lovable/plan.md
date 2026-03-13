

# Canovet Pet Care -- Frontend-Only Build

## Principles
- **No backend/auth logic** -- all mock data, no context providers for auth
- **Capacitor-ready** -- mobile-first, no browser-only APIs, safe area padding, bottom nav
- **Clean architecture** -- small focused components, shared types, constants separated

## Folder Structure

```text
src/
├── types/           # All TypeScript interfaces
│   └── index.ts     # Pet, Service, Address, Booking, User types
├── data/            # Mock data & constants
│   ├── services.ts  # Service categories, grooming/vet items with dog/cat prices
│   ├── doctors.ts   # Featured doctors
│   └── locations.ts # States, cities (only Ahmedabad active)
├── hooks/           # Custom hooks
│   └── useBookingStore.ts  # Zustand-like local state via useState for booking wizard
├── components/
│   ├── layout/
│   │   ├── AppShell.tsx       # Main layout: navbar + content + bottom nav
│   │   ├── Navbar.tsx         # Top bar: logo, location pill
│   │   └── BottomNav.tsx      # Mobile tab bar: Home, Bookings, Profile
│   ├── home/
│   │   ├── HeroSection.tsx    # Emotional hero with tagline + CTA
│   │   ├── ServiceGrid.tsx    # 5 service cards (Grooming, Vet On-Call, At Clinic, Pet Food, Training)
│   │   ├── DoctorCards.tsx    # Featured vets carousel
│   │   └── QuoteSection.tsx   # Inspirational pet quote
│   └── booking/
│       ├── StepProgress.tsx       # Step indicator bar
│       ├── HowItWorks.tsx         # Step 1: 3 info cards
│       ├── PetSelector.tsx        # Step 2: Select/add pets, multi-select
│       ├── ServicePicker.tsx      # Step 3: Service items + live pricing per pet type
│       ├── LocationPicker.tsx     # Step 4: State → City (only Ahmedabad)
│       ├── AddressPicker.tsx      # Step 5: Select or add address
│       ├── SearchingPartner.tsx   # Step 6: Radar pulse animation, 3-min timer
│       ├── PaymentOptions.tsx     # Step 7: Online/Offline + bill summary
│       └── BookingSuccess.tsx     # Confirmation screen
├── pages/
│   ├── Home.tsx            # Public landing
│   ├── Login.tsx           # Phone → OTP → Name (UI only, no real auth)
│   ├── ServiceBooking.tsx  # Wizard container with step state
│   ├── Bookings.tsx        # Mock booking list
│   ├── Profile.tsx         # User info, pets, addresses
│   └── ComingSoon.tsx      # Placeholder for inactive services/cities
└── index.css               # Canovet theme variables
```

## Theme (index.css)
- Primary: `#FF7A45` (warm orange)
- Background accents: `#FFF5F1` (soft peach), `#FFF9F5`
- Cards: `rounded-3xl`, soft shadows, hover lift
- Emotional design: paw prints, heart icons, warm copy ("Because they deserve the best")

## Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, services, doctors -- fully public |
| `/login` | Login | 3-step UI (phone/OTP/name), stores to localStorage |
| `/book/:type` | ServiceBooking | 7-step wizard |
| `/bookings` | Bookings | Mock booking cards with status |
| `/profile` | Profile | User card, pet list, addresses |
| `/coming-soon` | ComingSoon | "We're expanding!" |

## Booking Wizard State (local useState in ServiceBooking.tsx)
```text
{ step, selectedPets[], selectedServices[], location, address, paymentMethod }
```
No context providers -- single page manages all state, passes down as props. Clean and simple.

## Pricing Logic (pure function in `data/services.ts`)
- Each service item: `{ name, dogPrice, catPrice, icon }`
- `calcTotal(selectedPets, selectedServices)` → sums per-pet-type prices
- 2 dogs selected + Bath: dogPrice × 2
- 1 dog + 1 cat + Bath: dogPrice + catPrice

## Capacitor Considerations
- `safe-area-inset-*` CSS padding on AppShell
- Bottom nav uses `pb-safe` spacing
- No `window.confirm/alert` -- use toast/dialog components
- All navigation via React Router (works with Capacitor)
- Touch-friendly: min 44px tap targets, no hover-only interactions

## Build Order (5 phases)
1. **Theme + types + data files** -- foundation
2. **AppShell + Home page** -- public browsable UI
3. **Login page** -- UI only, localStorage persistence
4. **Booking wizard** -- all 7 steps with animations
5. **Bookings + Profile pages** -- complete the app

## Animations (Tailwind keyframes)
- `radar-pulse`: concentric circles for SearchingPartner
- `fade-in-up`: page transitions
- `scale-in`: card appearances
- `progress-fill`: step indicator animation

