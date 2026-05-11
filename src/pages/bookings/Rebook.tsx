import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import BookingFlow from '@/pages/booking/BookingFlow';
import { useBookingDraft } from '@/context/BookingDraftProvider';
import { getBooking } from '@/lib/bookingsStore';

/**
 * Wrapper that pre-fills the draft from a previous booking, locks the partner,
 * then renders the same scrollable BookingFlow under the same service route.
 */
const Rebook = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { draft, resetDraft } = useBookingDraft();

  useEffect(() => {
    if (!id) return;
    const b = getBooking(id);
    if (!b) {
      navigate('/bookings', { replace: true });
      return;
    }
    if (!draft.lockedPartner || draft.serviceKey !== b.serviceKey) {
      resetDraft({
        serviceKey: b.serviceKey,
        partner: b.partner ?? null,
        lockedPartner: !!b.partner,
        // variant intentionally left blank so user can pick a different sub-service
        // (e.g. previously Bath & Brush, now Spa) with the same partner.
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  return <BookingFlow />;
};

export default Rebook;
