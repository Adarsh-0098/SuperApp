
import SmoothScrollProvider from '@/components/smooth-scroll-provider';
import Header from '@/components/landing/header';
import HeroSection from '@/components/landing/hero-section';
import InfoSections from '@/components/landing/info-sections';
import Footer from '@/components/landing/footer';
import ThreeScene from '@/components/landing/three-scene';

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <div className="relative z-10 bg-background/80">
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
