import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { BookingDraftProvider } from "@/context/BookingDraftProvider";

import Splash from "./pages/Splash";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Bookings from "./pages/Bookings";
import Profile from "./pages/Profile";
import Accessories from "./pages/Accessories";
import Pets from "./pages/Pets";
import ComingSoon from "./pages/ComingSoon";
import VetConsultationChooser from "./pages/VetConsultationChooser";
import NotFound from "./pages/NotFound";

import BookingFlow from "./pages/booking/BookingFlow";
import Payment from "./pages/booking/Payment";
import Assigning from "./pages/booking/Assigning";
import Success from "./pages/booking/Success";
import BookingDetail from "./pages/bookings/BookingDetail";
import Rebook from "./pages/bookings/Rebook";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <BookingDraftProvider>
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/home" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/accessories" element={<Accessories />} />
            <Route path="/pets" element={<Pets />} />
            <Route path="/vet" element={<VetConsultationChooser />} />

            <Route path="/book/:service" element={<BookingFlow />} />
            <Route path="/book/:service/payment" element={<Payment />} />
            <Route path="/book/:service/assigning" element={<Assigning />} />
            <Route path="/book/success" element={<Success />} />

            <Route path="/bookings" element={<Bookings />} />
            <Route path="/bookings/:id" element={<BookingDetail />} />
            <Route path="/bookings/:id/rebook" element={<Rebook />} />

            <Route path="/profile" element={<Profile />} />
            <Route path="/coming-soon" element={<ComingSoon />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BookingDraftProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
