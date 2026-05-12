# Plan — Re-skin to Canovet "Claude" theme + merge Vet services

Goal: keep our app's existing flow and features (scrollable booking, partner reveal, rebooking, follow-ups, splash + name capture, address/clinic auto-pick, etc.) and re-skin everything to match `canovet_app_2.jsx`. Also merge Vet On-Call + At Clinic into one "Vet Consultation" tile. No business logic changes, no new backend.

---

## 1. Design system overhaul (`index.css` + `tailwind.config.ts`)

Replace the current warm-orange palette with the forest/leaf/amber tokens from the mockup, all stored as HSL semantic tokens:

- `--background` → off-white `#F5FAF7`
- `--foreground` → deep ink `#081C13`
- `--card` → white, `--card-foreground` → ink
- `--primary` → forest `#0B3B2A`, `--primary-foreground` → white
- `--secondary` → leaf-light `#E3F6EE`, `--secondary-foreground` → forest
- `--accent` → leaf `#27AE78`
- `--muted` → gray-50 `#F0F5F2`, `--muted-foreground` → `#3E6255`
- `--destructive` → `#E05C35`
- `--border` / `--input` → `#DDE8E3`
- `--ring` → leaf
- New service-tinted tokens: `--svc-grooming` (leaf), `--svc-vet` (blue `#2E7BD4`), `--svc-clinic` (amber `#F5922A`), `--svc-accessories` (purple), `--svc-food` (red), each with a `-soft` light variant for tile backgrounds.
- Radii bumped: `--radius` to `1.25rem`; add `rounded-3xl` usage on cards/tiles.
- Shadows: add `--shadow-card` (soft) and `--shadow-elevated` utilities.
- Dark mode kept; map the same tokens to darker forest values.

Typography:
- Add Google Fonts link in `index.html`: DM Serif Display + DM Sans.
- Tailwind: `fontFamily.serif = ['"DM Serif Display"', 'serif']`, `fontFamily.sans = ['"DM Sans"', ...]`.
- Apply `font-serif` to all H1/H2/section titles via component edits; body stays `font-sans`.

All colors stay HSL semantic tokens — no hex in components.

## 2. Service catalog: merge Vet On-Call + At Clinic

`src/data/services.ts`:
- Replace the two separate tiles with a single `vet-consultation` tile (icon: stethoscope, leaf-soft background).
- Keep `pet-accessories` and `pet-food` as `active: false` (Coming Soon, non-clickable).
- Final 4 home tiles: Pet Grooming, Vet Consultation, Pet Accessories (soon), Pet Food (soon).

Routing (`App.tsx`):
- New route `/vet` → `VetConsultationChooser` page.
- Existing `/book/vet-on-call` and `/book/at-clinic` flows stay exactly as they are (no logic changes).

New page `src/pages/VetConsultationChooser.tsx`:
- Two large cards: "Vet On-Call (at home)" → navigates to `/book/vet-on-call`, and "At Clinic Visit" → `/book/at-clinic`.
- Each card shows a short blurb, price-from, and an arrow. Uses the new theme tokens.

`ServiceGrid.tsx` updates:
- Render the 4 tiles in a responsive grid: 2 cols on mobile, 3 cols on `sm`, 4 cols on `lg`.
- Inactive tiles render with a "Coming Soon" pill and no click handler (already implemented — keep behavior, restyle).

## 3. Re-skin existing screens (presentation only)

Files to restyle to the new tokens + serif headings; no logic changes:

- `Splash.tsx` — forest background, serif wordmark, leaf CTA.
- `Home.tsx` + `HeroSection.tsx` + `QuoteSection.tsx` + `DoctorCards.tsx` — soft off-white bg, serif headings, leaf accents, larger rounded cards, soft shadows.
- `Navbar.tsx` + `BottomNav.tsx` — white surface, leaf active state, forest icons.
- Booking flow files (`BookingFlow.tsx`, all `sections/*`, `StickyCheckoutBar.tsx`, `SummaryChip.tsx`, `PartnerCard.tsx`):
  - Section titles → serif.
  - Selected states use `border-primary` + `bg-secondary` (leaf-light).
  - Sticky checkout bar uses forest primary button.
  - All inputs/buttons get `rounded-2xl` consistently.
- `Payment.tsx`, `Assigning.tsx` (partner reveal animation), `Success.tsx` — new palette; assigning radar pulses use `--accent`.
- `Bookings.tsx` (Upcoming / Past / For You tabs), `BookingDetail.tsx`, `Rebook.tsx`, `RateAndReport.tsx` — restyle.
- `Pets.tsx`, `Profile.tsx`, `Login.tsx`, `Accessories.tsx`, `ComingSoon.tsx` — restyle.

## 4. Responsive layout pass

Currently the app is mobile-first with `max-w-lg` containers. Make it work cleanly up to desktop without losing the mobile feel:

- Wrap top-level page content in `max-w-lg mx-auto` on mobile, `md:max-w-2xl`, `lg:max-w-4xl` on larger viewports where appropriate.
- `Home`: hero becomes 2-column on `md+` (copy left, illustration right). Service grid scales 2→3→4 cols.
- `BookingFlow`: keep single column on mobile, on `lg+` show a 2-column layout — sections on the left, sticky summary card (pets, variant, slot, total) on the right; sticky checkout bar collapses into the summary card on `lg+`.
- `BottomNav` hidden on `md+`; `Navbar` becomes the primary nav on desktop with inline links.
- All tap targets ≥ 44px; preserve `pt-safe` / `pb-safe`.

## 5. What stays exactly the same

- Browse-first auth (3-step Phone/OTP/Name only on booking/profile).
- Scrollable booking with auto-scroll between sections (`useAutoScrollOn`).
- Service-specific date rules in `SlotSection` (vet today only, grooming/clinic tomorrow+).
- Partner busy/past slot logic + alternative-slots banner.
- Partner reveal 10–15s animation on `/book/:service/assigning`.
- Rebook flow (locked partner, blank variant).
- Follow-ups in `Bookings` "For You" tab.
- localStorage seeding (mock user, 7 bookings) untouched.
- Splash + name capture flow untouched.
- Coming-Soon behavior for Accessories/Food untouched.

## 6. Technical notes

- All new colors added as HSL CSS variables in `index.css` and mapped in `tailwind.config.ts` under `theme.extend.colors` so classes like `bg-svc-vet-soft text-svc-vet` work.
- Fonts loaded via `<link>` tags in `index.html` (preconnect + DM Serif Display + DM Sans 400/500/700).
- No new dependencies. No backend changes. No data-shape changes — the merge is purely a UI/route change; under the hood we still write `serviceKey: 'vet-on-call' | 'at-clinic'` into bookings so existing seeded data and follow-ups keep working.
- Files created: `src/pages/VetConsultationChooser.tsx`.
- Files edited: `index.html`, `src/index.css`, `tailwind.config.ts`, `src/App.tsx`, `src/data/services.ts`, `src/components/home/ServiceGrid.tsx`, `HeroSection.tsx`, `QuoteSection.tsx`, `DoctorCards.tsx`, `Navbar.tsx`, `BottomNav.tsx`, all booking pages + sections, `Bookings.tsx`, `BookingDetail.tsx`, `Rebook.tsx`, `RateAndReport.tsx`, `Splash.tsx`, `Home.tsx`, `Pets.tsx`, `Profile.tsx`, `Login.tsx`, `Accessories.tsx`, `ComingSoon.tsx`.

## 7. Out of scope

- No new features beyond the Vet chooser.
- No changes to mock data shapes, localStorage keys, or seed logic.
- No new libraries (Framer Motion, GSAP, etc.) — animations stay CSS-based.
