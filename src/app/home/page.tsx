import SmoothScrollProvider from '@/components/smooth-scroll-provider';
import ThreeScene from '@/components/landing/three-scene';
import Header from '@/components/landing/header';
import HeroSection from '@/components/landing/hero-section';
import InfoSections from '@/components/landing/info-sections';
import Footer from '@/components/landing/footer';

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <div className="relative z-0">
        <Header />
        <main>
          <HeroSection />
          <InfoSections />
        </main>
        <Footer />
      </div>
      <ThreeScene />
    </SmoothScrollProvider>
  );
}
