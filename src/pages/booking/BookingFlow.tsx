import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import PetSection from '@/components/booking/sections/PetSection';
import ClinicLocationSection from '@/components/booking/sections/ClinicLocationSection';
import VariantSection from '@/components/booking/sections/VariantSection';
import SlotSection from '@/components/booking/sections/SlotSection';
import AddressSection from '@/components/booking/sections/AddressSection';
import StickyCheckoutBar from '@/components/booking/StickyCheckoutBar';
import PartnerCard from '@/components/booking/PartnerCard';

import { useBookingDraft } from '@/context/BookingDraftProvider';
import { getCurrentUser, addPet as addPetStore, addAddress as addAddressStore } from '@/lib/userStore';
import { getServiceLabel, getVariantsForService } from '@/data/serviceVariants';
import { clinics } from '@/data/clinics';
import { useAutoScrollOn } from '@/hooks/useAutoScroll';
import { calcTotal, type Address, type Pet, type ServiceKey } from '@/types';

const isServiceKey = (s: string | undefined): s is ServiceKey =>
  s === 'grooming' || s === 'vet-on-call' || s === 'at-clinic';

const SectionShell = ({
  title, subtitle, refEl, children,
}: {
  title: string;
  subtitle?: string;
  refEl: React.Ref<HTMLDivElement>;
  children: React.ReactNode;
}) => (
  <section ref={refEl} className="px-4 py-4 scroll-mt-24">
    <h2 className="text-base font-bold text-foreground mb-1">{title}</h2>
    {subtitle && <p className="text-xs text-muted-foreground mb-3">{subtitle}</p>}
    {children}
  </section>
);

const BookingFlow = () => {
  const { service } = useParams<{ service: string }>();
  const navigate = useNavigate();
  const { draft, setDraft, resetDraft } = useBookingDraft();

  const serviceKey: ServiceKey = isServiceKey(service)
    ? service
    : (draft.serviceKey ?? 'grooming');
  const isClinic = serviceKey === 'at-clinic';

  const currentUser = getCurrentUser();
  const [savedPets, setSavedPets] = useState<Pet[]>(currentUser?.pets ?? []);
  const [savedAddresses, setSavedAddresses] = useState<Address[]>(currentUser?.addresses ?? []);

  useEffect(() => {
    if (isServiceKey(service) && draft.serviceKey !== service && !draft.lockedPartner) {
      resetDraft({ serviceKey: service });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [service]);

  if (!currentUser) {
    navigate(`/login?redirect=/book/${serviceKey}`, { replace: true });
    return null;
  }

  const variants = useMemo(() => getVariantsForService(serviceKey), [serviceKey]);

  const handleAddPet = (pet: Pet) => {
    const next = addPetStore(pet);
    if (next) setSavedPets(next.pets);
  };
  const handleAddAddress = (addr: Address) => {
    const next = addAddressStore(addr);
    if (next) setSavedAddresses(next.addresses);
  };

  // Pick a preferred city for the clinic step from the most recently added address.
  const preferredAddress = savedAddresses[savedAddresses.length - 1] ?? null;
  const preferredCity = preferredAddress?.city ?? null;
  const preferredState = preferredAddress?.state ?? null;

  // Auto-pick a clinic in the preferred city when a new address arrives and no clinic is chosen yet.
  useEffect(() => {
    if (!isClinic) return;
    if (draft.clinic) return;
    if (!preferredCity) return;
    const match = clinics.find(c => c.city === preferredCity);
    if (match) setDraft({ clinic: match });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isClinic, preferredCity]);

  // Section completion
  const clinicDone = !isClinic ? true : !!draft.clinic;
  const petsDone = draft.pets.length > 0;
  const variantDone = !!draft.variant;
  const slotDone = !!draft.slot?.date && !!draft.slot?.slot;
  const addressDone = isClinic ? !!draft.clinic : !!draft.address;

  const total = calcTotal(draft.pets, draft.variant);

  // Auto-scroll wiring (different order for clinic vs home flows)
  const petsRef = useAutoScrollOn<HTMLDivElement>(isClinic ? clinicDone : false, [isClinic]);
  const variantRef = useAutoScrollOn<HTMLDivElement>(petsDone && clinicDone);
  const slotRef = useAutoScrollOn<HTMLDivElement>(variantDone);
  const addressRef = useAutoScrollOn<HTMLDivElement>(slotDone && !isClinic);

  const allDone = petsDone && variantDone && slotDone && addressDone;

  const goPayment = () => {
    if (!allDone) return;
    navigate(`/book/${serviceKey}/payment`);
  };

  const PetsSection = (
    <SectionShell
      title="Select your pets"
      subtitle="Who's getting pampered? 🐶🐱"
      refEl={isClinic ? petsRef : (null as unknown as React.Ref<HTMLDivElement>)}
    >
      <PetSection
        savedPets={savedPets}
        selectedPets={draft.pets}
        onChange={pets => setDraft({ pets })}
        onAddPet={handleAddPet}
      />
    </SectionShell>
  );

  const ClinicStep = (
    <SectionShell
      title="Choose a clinic"
      subtitle="Pick your state, city and a partner clinic 🏥"
      refEl={null as unknown as React.Ref<HTMLDivElement>}
    >
      <ClinicLocationSection
        clinics={clinics}
        selected={draft.clinic}
        onSelect={c => setDraft({ clinic: c })}
        preferredCity={preferredCity}
        preferredState={preferredState}
      />
    </SectionShell>
  );

  return (
    <div className="min-h-screen bg-background pb-32">
      <header className="sticky top-0 z-40 bg-card/90 backdrop-blur-lg border-b border-border pt-safe">
        <div className="max-w-lg mx-auto flex items-center gap-3 px-4 h-14">
          <button onClick={() => navigate(-1)} aria-label="Back">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-base font-semibold text-foreground">{getServiceLabel(serviceKey)}</h1>
        </div>
      </header>

      <div className="max-w-lg mx-auto">
        {draft.lockedPartner && draft.partner && (
          <div className="px-4 pt-4 animate-fade-in-up">
            <p className="text-xs text-muted-foreground mb-1.5">Booking again with</p>
            <PartnerCard partner={draft.partner} />
          </div>
        )}

        {/* Order changes for at-clinic: Clinic → Pets → Variant → Slot. Home flows: Pets → Variant → Slot → Address. */}
        {isClinic ? ClinicStep : PetsSection}
        {isClinic && clinicDone && PetsSection}

        {petsDone && clinicDone && (
          <SectionShell
            title="Choose a service"
            subtitle="Pick what your pet needs ✨"
            refEl={variantRef}
          >
            <VariantSection
              variants={variants}
              selected={draft.variant}
              pets={draft.pets}
              onSelect={v => setDraft({ variant: v })}
            />
          </SectionShell>
        )}

        {variantDone && (
          <SectionShell
            title="Pick date & time"
            subtitle="Choose a date, then a 2-hour visit window 📅"
            refEl={slotRef}
          >
            <SlotSection
              value={draft.slot}
              onChange={slot => setDraft({ slot })}
              partner={draft.lockedPartner ? draft.partner : null}
              serviceKey={serviceKey}
            />
          </SectionShell>
        )}

        {slotDone && !isClinic && (
          <SectionShell
            title="Service address"
            subtitle="Where should we come? 🏠"
            refEl={addressRef}
          >
            <AddressSection
              savedAddresses={savedAddresses}
              selected={draft.address}
              onSelect={a => setDraft({ address: a })}
              onAddAddress={handleAddAddress}
            />
          </SectionShell>
        )}

        {slotDone && isClinic && draft.clinic && (
          <SectionShell
            title="Clinic address"
            subtitle="You'll visit this clinic"
            refEl={null as unknown as React.Ref<HTMLDivElement>}
          >
            <div className="bg-card rounded-2xl border border-border p-4">
              <h4 className="text-sm font-semibold text-foreground">{draft.clinic.name}</h4>
              <p className="text-xs text-muted-foreground mt-1">{draft.clinic.address}</p>
              <p className="text-[11px] text-muted-foreground mt-1">Open {draft.clinic.timing}</p>
            </div>
          </SectionShell>
        )}

        <div className="h-6" />
      </div>

      <StickyCheckoutBar
        total={total}
        subtitle={
          allDone
            ? `${draft.pets.length} pet${draft.pets.length > 1 ? 's' : ''} · ${draft.variant?.name}`
            : 'Complete the steps above'
        }
        disabled={!allDone}
        onContinue={goPayment}
      />
    </div>
  );
};

export default BookingFlow;
