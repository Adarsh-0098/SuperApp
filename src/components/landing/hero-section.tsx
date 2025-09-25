import { Button } from "@/components/ui/button";
import { ArrowRight, LogIn } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative pt-48 pb-32 flex items-center justify-center text-center overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter mb-4 text-glow-primary">
          Blockchain-Based FMCG Fake Product Detection SuperApp
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
          Ensuring authenticity and trust in every product with cutting-edge technology. Your guard against counterfeits.
        </p>
        <div className="flex gap-4 justify-center">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 box-glow-primary" asChild>
            <Link href="/signup">
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
             <Link href="/login">
              Login <LogIn className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80 z-0"></div>
    </section>
  );
}
