import SmoothScrollProvider from '@/components/smooth-scroll-provider';
import ThreeScene from '@/components/landing/three-scene';
import Header from '@/components/landing/header';
import HeroSection from '@/components/landing/hero-section';
import ProblemSection from '@/components/landing/problem-section';
import SolutionSection from '@/components/landing/solution-section';
import FeaturesSection from '@/components/landing/features-section';
import Footer from '@/components/landing/footer';

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <div className="relative z-0">
        <Header />
        <main>
          <HeroSection />
          <ProblemSection />
          <SolutionSection />
          <FeaturesSection />
        </main>
        <Footer />
      </div>
      <ThreeScene />
    </SmoothScrollProvider>
  );
}
