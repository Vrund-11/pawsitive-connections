import { useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getServicesForType, getServiceCategoryName } from '@/data/services';
import { clinics } from '@/data/clinics';
import type { Pet, ServiceItem, Address, BookingState, Clinic } from '@/types';

import StepProgress from '@/components/booking/StepProgress';
import HowItWorks from '@/components/booking/HowItWorks';
import PetSelector from '@/components/booking/PetSelector';
import ServicePicker from '@/components/booking/ServicePicker';
import DateTimePicker from '@/components/booking/DateTimePicker';
import AddressPicker from '@/components/booking/AddressPicker';
import ClinicSelector from '@/components/booking/ClinicSelector';
import SearchingPartner from '@/components/booking/SearchingPartner';
import PaymentOptions from '@/components/booking/PaymentOptions';
import BookingSuccess from '@/components/booking/BookingSuccess';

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
  const isClinic = type === 'at-clinic';

  const currentUser = getCurrentUser();

  const stepLabels = isClinic
    ? ['How it works', 'Select pets', 'Choose services', 'Pick date & time', 'Select clinic', 'Finding partner', 'Payment']
    : ['How it works', 'Select pets', 'Choose services', 'Pick date & time', 'Delivery address', 'Finding partner', 'Payment'];

  const [booking, setBooking] = useState<BookingState>({
    step: 1,
    selectedPets: [],
    selectedServices: [],
    selectedDate: null,
    selectedTime: null,
    address: null,
    selectedClinic: null,
    paymentMethod: null,
  });

  const [allPets, setAllPets] = useState<Pet[]>(() => {
    return currentUser?.pets?.length > 0 ? currentUser.pets : [];
  });

  const [allAddresses, setAllAddresses] = useState<Address[]>(() => {
    return currentUser?.addresses?.length > 0 ? currentUser.addresses : [];
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const setStep = (step: number) => setBooking(b => ({ ...b, step }));

  const handleAddPet = (pet: Pet) => {
    setAllPets(prev => {
      const updated = [...prev, pet];
      const user = { ...currentUser, pets: updated };
      localStorage.setItem('canovet_current_user', JSON.stringify(user));
      const users = JSON.parse(localStorage.getItem('canovet_users') || '{}');
      if (currentUser?.phone) { users[currentUser.phone] = user; }
      localStorage.setItem('canovet_users', JSON.stringify(users));
      return updated;
    });
  };

  const handleAddAddress = (address: Address) => {
    setAllAddresses(prev => {
      const updated = [...prev, address];
      const user = { ...currentUser, addresses: updated };
      localStorage.setItem('canovet_current_user', JSON.stringify(user));
      const users = JSON.parse(localStorage.getItem('canovet_users') || '{}');
      if (currentUser?.phone) { users[currentUser.phone] = user; }
      localStorage.setItem('canovet_users', JSON.stringify(users));
      return updated;
    });
  };

  const handlePartnerFound = useCallback(() => {
    setStep(7);
  }, []);

  const handleConfirmBooking = () => {
    setIsSuccess(true);
  };

  if (!currentUser) {
    navigate(`/login?redirect=/book/${type}`, { replace: true });
    return null;
  }

  if (isSuccess && (booking.address || booking.selectedClinic)) {
    const displayAddress = booking.address || {
      id: 'clinic',
      label: booking.selectedClinic?.name || 'Clinic',
      house: booking.selectedClinic?.address || '',
      area: '',
      city: booking.selectedClinic?.city || '',
      state: 'Gujarat',
      pincode: '',
    };
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-lg mx-auto">
          <BookingSuccess
            pets={booking.selectedPets}
            services={booking.selectedServices}
            address={displayAddress}
            selectedDate={booking.selectedDate}
            selectedTime={booking.selectedTime}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border pt-safe">
        <div className="max-w-lg mx-auto flex items-center gap-3 px-4 h-14">
          <button onClick={() => booking.step === 1 ? navigate(-1) : setStep(booking.step - 1)}>
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-base font-semibold text-foreground">{categoryName}</h1>
        </div>
        {booking.step < 6 && (
          <div className="max-w-lg mx-auto">
            <StepProgress currentStep={booking.step} totalSteps={7} labels={stepLabels} />
          </div>
        )}
      </div>

      <div className="max-w-lg mx-auto">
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
          <DateTimePicker
            selectedDate={booking.selectedDate}
            selectedTime={booking.selectedTime}
            onSelectDate={(date) => setBooking(b => ({ ...b, selectedDate: date }))}
            onSelectTime={(time) => setBooking(b => ({ ...b, selectedTime: time }))}
            onNext={() => setStep(5)}
            onBack={() => setStep(3)}
          />
        )}

        {booking.step === 5 && !isClinic && (
          <AddressPicker
            addresses={allAddresses}
            selectedAddress={booking.address}
            onSelect={(addr) => setBooking(b => ({ ...b, address: addr }))}
            onAddAddress={handleAddAddress}
            onNext={() => setStep(6)}
            onBack={() => setStep(4)}
          />
        )}

        {booking.step === 5 && isClinic && (
          <ClinicSelector
            clinics={clinics}
            selectedClinic={booking.selectedClinic}
            onSelect={(clinic) => setBooking(b => ({ ...b, selectedClinic: clinic }))}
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
    </div>
  );
};

export default ServiceBooking;
