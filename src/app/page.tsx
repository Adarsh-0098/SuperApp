
"use client";

import { Button } from "@/components/ui/button";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAnimation } from "@/context/animation-context";

export default function GetStartedPage() {
  const router = useRouter();
  const { startAnimation } = useAnimation();

  const handleGetStarted = () => {
    startAnimation();
    setTimeout(() => {
      router.push("/home");
    }, 2500); // Wait for zoom animation to largely complete
  };

  return (
    <div className="h-screen w-full flex items-center justify-center text-center bg-transparent">
      <div className="flex flex-col items-center gap-6 p-4 relative z-10">
        <ShieldCheck className="w-24 h-24 text-primary animate-pulse" />
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-glow-primary">
          Welcome to FMCG ChainGuard
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Your ultimate shield against counterfeit products in the FMCG industry.
          Verify authenticity with blockchain, AI, and an immersive experience.
        </p>
        <Button size="lg" onClick={handleGetStarted}>
          Get Started <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}

    