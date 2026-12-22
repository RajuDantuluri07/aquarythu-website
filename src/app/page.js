import Header from '@/components/Header';
import Hero from '@/components/Hero';
import DayOnFarm from '@/components/DayOnFarm';
import Features from '@/components/Features';
import FAQ from '@/components/FAQ';
import CtaBand from '@/components/CtaBand';
import Footer from '@/components/Footer';
import StickyCta from '@/components/StickyCta';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <DayOnFarm />
      <Features />
      <FAQ />
      <CtaBand />

      <Footer />
      <StickyCta />
    </main>
  );
}
