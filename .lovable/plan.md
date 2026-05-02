# Canovet — Scrollable Booking, Payment, History & Complaints

Pure frontend (React + Vite + Tailwind, mock data in localStorage). Capacitor-friendly. Uses existing react-router-dom (not TanStack — keeps stack consistent with current code).

## 1. Home page changes (`/`)

- Replace **Pet Training** tile with **Pet Accessories** → routes to `/accessories`.
- Final service tiles: **Grooming**, **Vet on Call**, **At Clinic**, **Pet Accessories**.
- Remove the standalone "How it works" section above services on Home.
- Tapping a service tile goes directly into the new scrollable booking flow (no intermediate step screen).
- `services.ts` updated; `ServiceGrid.tsx` switched to a 2-col mobile / 4-col desktop layout for the 4 tiles.

## 2. Pet Accessories Coming Soon (`/accessories`)

- Branded illustrated coming soon page (paw + box illustration), "Notify me" button (mock toast), "Back to Home" button.

## 3. Scrollable booking flow (`/book/:service`)

Single page; each section reveals as the previous is filled. Auto-scrolls smoothly into view. No "Next" buttons between sections — only the sticky bottom CTA.

```text
[ Header: service name + back ]
   ▼
1. Select / Add Pet                         → auto-scroll on pick
   ▼
2. (At-Clinic only) Search & pick clinic    → auto-scroll on pick
   ▼
3. Choose Service variant                    → auto-scroll on pick
   ▼
4. Date strip (next 14 days) + 2-hour slot pills (10–12, 12–2, 2–4, 4–6)
   ▼
5. Address (Grooming, Vet on Call) — At-Clinic shows clinic address (read-only)
   ▼
[ Sticky bottom: running summary + total + "Continue to Payment" ]
```

Behaviors:
- Completed sections collapse to a compact summary chip with an Edit (pencil) icon.
- Slots: past slots disabled for today; future days all enabled.
- Pet section: chips of saved pets + "Add new pet" sheet (name, species, breed, age, notes, optional photo via base64).
- At-Clinic step 2: sticky search bar + city filter; clinic cards show name, rating, distance, services.

## 4. Payment page (`/book/:service/payment`)

- Order summary card (pet(s), service variant, date+slot, address/clinic, total).
- Method options gated by service:
  - Grooming → COD or Online
  - Vet on Call → Online only
  - At Clinic → COD only
- Selected method highlighted; primary CTA "Confirm Booking".

## 5. Partner assignment (`/book/:service/assigning`)

- Grooming & Vet on Call only.
- Animated "Finding your partner…" (~5s, radar pulse + paw locator) then partner card slides in (photo, name, jobsDone, ⭐ rating, services, years experience).
- Auto-advance to success after 1.5s (or "Continue" button).
- At Clinic skips this and goes straight to success with the chosen clinic + doctor.

## 6. Booking success (`/book/success`)

- Large check mark, generated booking code (e.g. `CNV-2A9F`), summary, partner/clinic card, slot, "View Booking" + "Back to Home".

## 7. Bookings history (`/bookings`, `/bookings/:id`, `/bookings/:id/rebook`)

- `/bookings` with tabs **Upcoming / Past**.
- Past cards show partner mini-card and "Book again with [Partner]" button.
- `/bookings/:id` detail with rating + report sections (for completed bookings).
- `/bookings/:id/rebook` opens scrollable flow with partner pre-locked at top, skipping clinic/partner steps; uses same payment & success flow (no assigning step — partner already chosen).

## 8. Complaint / report

On a completed booking detail page:
- "Rate your experience" — 1–5 stars + optional text.
- "Report an issue" — category (Late, Pet handling, Pricing, Communication, Other), severity (Low/Med/High), description, optional photos. Stored in localStorage as a `Complaint` record.

## 9. Routes added/changed

```text
/                              Home
/accessories                   Coming soon
/pets                          Manage pets (saved pets + add)
/book/:service                 Scrollable booking
/book/:service/payment         Payment selection
/book/:service/assigning       Partner reveal (grooming, vet-on-call)
/book/success                  Confirmation
/bookings                      History (Upcoming / Past)
/bookings/:id                  Detail + rate + report
/bookings/:id/rebook           Pre-filled flow with partner locked
/profile                       Account, addresses, logout
/login                         Existing
```

## 10. Architecture / technical notes

- **Routing**: keep `react-router-dom` (no TanStack swap — avoids large refactor).
- **BookingDraftProvider**: React Context holding the active booking draft; persisted to localStorage so refresh keeps progress. Read by booking, payment, assigning, and success screens.
- **Auto-scroll**: each section gets a `ref`; on transition empty → set, call `ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })`.
- **Slot model**: `{ date: ISO, slot: '10-12' | '12-2' | '2-4' | '4-6' }`.
- **Partner reveal**: `setTimeout` 5s → pick mock partner from `data/partners.ts` → animate in (Tailwind `animate-fade-in-up` + `scale-in`).
- **Mock storage keys**: `canovet_current_user`, `canovet_bookings`, `canovet_complaints`, `canovet_draft`.
- **Types added/extended**: `Partner`, `ServiceVariant`, `Slot`, `Booking` (+ `partner`, `variant`, `rating`, `complaint`), `Complaint`.

### Files to create

- `src/context/BookingDraftProvider.tsx`
- `src/hooks/useAutoScroll.ts`
- `src/data/partners.ts`, `src/data/serviceVariants.ts`
- `src/pages/Accessories.tsx`
- `src/pages/Pets.tsx`
- `src/pages/booking/BookingFlow.tsx` (scrollable single-page flow)
- `src/pages/booking/Payment.tsx`
- `src/pages/booking/Assigning.tsx`
- `src/pages/booking/Success.tsx`
- `src/pages/bookings/BookingDetail.tsx`
- `src/pages/bookings/Rebook.tsx`
- `src/components/booking/sections/PetSection.tsx`
- `src/components/booking/sections/ClinicSection.tsx`
- `src/components/booking/sections/VariantSection.tsx`
- `src/components/booking/sections/SlotSection.tsx`
- `src/components/booking/sections/AddressSection.tsx`
- `src/components/booking/SummaryChip.tsx`
- `src/components/booking/StickyCheckoutBar.tsx`
- `src/components/booking/PartnerCard.tsx`
- `src/components/bookings/RateAndReport.tsx`

### Files to modify

- `src/App.tsx` — new routes, wrap `BookingDraftProvider`.
- `src/data/services.ts` — replace Training with Pet Accessories.
- `src/components/home/ServiceGrid.tsx` — 4-tile responsive grid.
- `src/pages/Home.tsx` — remove "How it works".
- `src/pages/Bookings.tsx` — Upcoming/Past tabs + rebook button.
- `src/types/index.ts` — extend models.

### Files to delete (replaced by new flow)

- `src/pages/ServiceBooking.tsx` (replaced by `BookingFlow`)
- `src/components/booking/HowItWorks.tsx`
- `src/components/booking/StepProgress.tsx`
- `src/components/booking/ClinicSelector.tsx`, `DateTimePicker.tsx`, `AddressPicker.tsx`, `PetSelector.tsx`, `ServicePicker.tsx`, `SearchingPartner.tsx`, `PaymentOptions.tsx`, `BookingSuccess.tsx` — logic absorbed into the new section components / pages.

## Implementation order

1. Types + draft context + mock data (partners, variants).
2. Home tile change + Accessories page.
3. Scrollable BookingFlow with all 5 sections + sticky CTA + auto-scroll.
4. Payment page (gated methods).
5. Assigning page + partner reveal animation.
6. Success page + booking persistence.
7. Bookings list (Upcoming/Past tabs) + Detail + Rate/Report.
8. Rebook flow (partner pre-locked variant of BookingFlow).
9. Routes wiring + cleanup of deprecated files.

Out of scope: real backend, real payments, push notifications.
