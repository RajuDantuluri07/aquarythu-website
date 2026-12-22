import Header from '@/components/Header';
import Hero from '@/components/Hero';
import SocialProof from '@/components/SocialProof';
import DayOnFarm from '@/components/DayOnFarm';
import Features from '@/components/Features';
import FAQ from '@/components/FAQ';
import CtaBand from '@/components/CtaBand';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <SocialProof />
      <DayOnFarm />
      <Features />
      <FAQ />
      <CtaBand />

      <Footer />
    </main>
  );
}
