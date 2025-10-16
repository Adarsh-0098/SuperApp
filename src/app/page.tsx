
import Footer from "@/components/landing/footer";
import Header from "@/components/landing/header";
import HeroSection from "@/components/landing/hero-section";
import InfoSections from "@/components/landing/info-sections";
import ThreeScene from "@/components/landing/three-scene";
import SmoothScrollProvider from "@/components/smooth-scroll-provider";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <div className="relative z-10">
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
