import AppShell from '@/components/layout/AppShell';
import HeroSection from '@/components/home/HeroSection';
import ServiceGrid from '@/components/home/ServiceGrid';
import DoctorCards from '@/components/home/DoctorCards';
import QuoteSection from '@/components/home/QuoteSection';

const Home = () => {
  return (
    <AppShell>
      <HeroSection />
      <ServiceGrid />
      <DoctorCards />
      <QuoteSection />
    </AppShell>
  );
};

export default Home;
