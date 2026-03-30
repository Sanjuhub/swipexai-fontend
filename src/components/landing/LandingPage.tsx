import LandingFooter from '@/components/landing/LandingFooter';
import LandingHeader from '@/components/landing/LandingHeader';
import LandingHero from '@/components/landing/LandingHero';

export default function LandingPage() {
  return (
    <main className='min-h-screen bg-[#f7f8fe] text-slate-950'>
      <LandingHeader />
      <LandingHero />
      <LandingFooter />
    </main>
  );
}
