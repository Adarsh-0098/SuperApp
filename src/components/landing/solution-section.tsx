"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

export default function SolutionSection() {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const listItemsRef = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate left column
      gsap.from(leftColRef.current, {
        opacity: 0,
        x: -100,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });

      // Animate right column
      gsap.from(rightColRef.current, {
        opacity: 0,
        x: 100,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });

      // Animate list items
      listItemsRef.current.forEach((item, index) => {
        if (item) {
          gsap.from(item, {
            opacity: 0,
            x: -20,
            duration: 0.5,
            delay: 0.5 + index * 0.2,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              toggleActions: "play none none none",
            },
          });
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div ref={leftColRef} className="opacity-0">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-glow-primary">Our Revolutionary Solution</h2>
            <p className="text-lg text-muted-foreground mb-6">
              FMCG ChainGuard leverages a powerful combination of technologies to create an unbreakable chain of trust from manufacturer to consumer.
            </p>
            <ul className="space-y-4">
              <li ref={el => listItemsRef.current[0] = el} className="flex items-start opacity-0">
                <CheckCircle className="w-6 h-6 text-accent mr-4 mt-1 shrink-0" />
                <span><span className="font-semibold text-accent">Immutable Ledger:</span> Every product journey is recorded on a tamper-proof blockchain.</span>
              </li>
              <li ref={el => listItemsRef.current[1] = el} className="flex items-start opacity-0">
                <CheckCircle className="w-6 h-6 text-accent mr-4 mt-1 shrink-0" />
                <span><span className="font-semibold text-accent">Instant Verification:</span> Consumers can instantly verify product authenticity with a simple scan.</span>
              </li>
              <li ref={el => listItemsRef.current[2] = el} className="flex items-start opacity-0">
                <CheckCircle className="w-6 h-6 text-accent mr-4 mt-1 shrink-0" />
                <span><span className="font-semibold text-accent">AI-Powered Insights:</span> Our platform analyzes supply chain data to proactively identify potential threats.</span>
              </li>
            </ul>
          </div>
          <div ref={rightColRef} className="flex items-center justify-center opacity-0">
            <Card className="relative p-8 border-2 border-primary/50 bg-background/30 backdrop-blur-sm box-glow-primary">
              <CardContent className="flex flex-col items-center justify-center text-center">
                <Zap className="w-24 h-24 text-primary animate-pulse" />
                <h3 className="mt-6 text-2xl font-bold">The SuperApp</h3>
                <p className="mt-2 text-muted-foreground">One app to secure, verify, and engage with your favorite brands.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
