import { useState, useCallback, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getServicesForType, getServiceCategoryName } from '@/data/services';
import { samplePets, sampleAddresses } from '@/data/mockData';
import type { Pet, ServiceItem, Address, BookingState } from '@/types';

import StepProgress from '@/components/booking/StepProgress';
import HowItWorks from '@/components/booking/HowItWorks';
import PetSelector from '@/components/booking/PetSelector';
import ServicePicker from '@/components/booking/ServicePicker';
import LocationPicker from '@/components/booking/LocationPicker';
import AddressPicker from '@/components/booking/AddressPicker';
import SearchingPartner from '@/components/booking/SearchingPartner';
import PaymentOptions from '@/components/booking/PaymentOptions';
import BookingSuccess from '@/components/booking/BookingSuccess';

const stepLabels = [
  'How it works',
  'Select pets',
  'Choose services',
  'Select location',
  'Delivery address',
  'Finding partner',
  'Payment',
];

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem('canovet_current_user') || 'null');
  } catch {
    return null;
  }
}

const ServiceBooking = () => {
  const { type = 'grooming' } = useParams();
  const navigate = useNavigate();
  const services = getServicesForType(type);
  const categoryName = getServiceCategoryName(type);

  const currentUser = getCurrentUser();

  const [booking, setBooking] = useState<BookingState>({
    step: 1,
    selectedPets: [],
    selectedServices: [],
    location: { state: '', city: '' },
    address: null,
    paymentMethod: null,
  });

  const [allPets, setAllPets] = useState<Pet[]>(() => {
    return currentUser?.pets?.length > 0 ? currentUser.pets : samplePets;
  });

  const [allAddresses, setAllAddresses] = useState<Address[]>(() => {
    return currentUser?.addresses?.length > 0 ? currentUser.addresses : sampleAddresses;
  });

  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (!currentUser) {
      navigate(`/login?redirect=/book/${type}`, { replace: true });
    }
  }, [currentUser, navigate, type]);

  const setStep = (step: number) => setBooking(b => ({ ...b, step }));

  const handleAddPet = (pet: Pet) => {
    setAllPets(prev => [...prev, pet]);
    const user = { ...currentUser, pets: [...allPets, pet] };
    localStorage.setItem('canovet_current_user', JSON.stringify(user));
    const users = JSON.parse(localStorage.getItem('canovet_users') || '{}');
    users[currentUser.phone] = user;
    localStorage.setItem('canovet_users', JSON.stringify(users));
  };

  const handleAddAddress = (address: Address) => {
    setAllAddresses(prev => [...prev, address]);
    const user = { ...currentUser, addresses: [...allAddresses, address] };
    localStorage.setItem('canovet_current_user', JSON.stringify(user));
    const users = JSON.parse(localStorage.getItem('canovet_users') || '{}');
    users[currentUser.phone] = user;
    localStorage.setItem('canovet_users', JSON.stringify(users));
  };

  const handlePartnerFound = useCallback(() => {
    setStep(7);
  }, []);

  const handleConfirmBooking = () => {
    setIsSuccess(true);
  };

  if (!currentUser) return null;

  if (isSuccess && booking.address) {
    return (
      <div className="min-h-screen bg-background max-w-md mx-auto">
        <BookingSuccess
          pets={booking.selectedPets}
          services={booking.selectedServices}
          address={booking.address}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto">
      <div className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border pt-safe">
        <div className="flex items-center gap-3 px-4 h-14">
          <button onClick={() => booking.step === 1 ? navigate(-1) : setStep(booking.step - 1)}>
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-base font-semibold text-foreground">{categoryName}</h1>
        </div>
        {booking.step < 6 && (
          <StepProgress currentStep={booking.step} totalSteps={7} labels={stepLabels} />
        )}
      </div>

      {booking.step === 1 && <HowItWorks onNext={() => setStep(2)} />}

      {booking.step === 2 && (
        <PetSelector
          pets={allPets}
          selectedPets={booking.selectedPets}
          onSelect={(pets) => setBooking(b => ({ ...b, selectedPets: pets }))}
          onAddPet={handleAddPet}
          onNext={() => setStep(3)}
          onBack={() => setStep(1)}
        />
      )}

      {booking.step === 3 && (
        <ServicePicker
          services={services}
          selectedServices={booking.selectedServices}
          selectedPets={booking.selectedPets}
          onSelect={(s) => setBooking(b => ({ ...b, selectedServices: s }))}
          onNext={() => setStep(4)}
          onBack={() => setStep(2)}
        />
      )}

      {booking.step === 4 && (
        <LocationPicker
          selectedState={booking.location.state}
          selectedCity={booking.location.city}
          onSelectState={(state) => setBooking(b => ({ ...b, location: { ...b.location, state } }))}
          onSelectCity={(city) => setBooking(b => ({ ...b, location: { ...b.location, city } }))}
          onNext={() => setStep(5)}
          onBack={() => setStep(3)}
        />
      )}

      {booking.step === 5 && (
        <AddressPicker
          addresses={allAddresses}
          selectedAddress={booking.address}
          selectedCity={booking.location.city}
          selectedState={booking.location.state}
          onSelect={(addr) => setBooking(b => ({ ...b, address: addr }))}
          onAddAddress={handleAddAddress}
          onNext={() => setStep(6)}
          onBack={() => setStep(4)}
        />
      )}

      {booking.step === 6 && <SearchingPartner onFound={handlePartnerFound} />}

      {booking.step === 7 && (
        <PaymentOptions
          selectedPets={booking.selectedPets}
          selectedServices={booking.selectedServices}
          paymentMethod={booking.paymentMethod}
          onSelectPayment={(m) => setBooking(b => ({ ...b, paymentMethod: m }))}
          onConfirm={handleConfirmBooking}
          onBack={() => setStep(5)}
        />
      )}
    </div>
  );
};

export default ServiceBooking;
