"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShieldOff, AlertTriangle, PackageX } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const problems = [
  {
    icon: <PackageX className="w-10 h-10 text-destructive" />,
    title: "Counterfeit Products",
    description: "Millions of consumers are exposed to fake goods, leading to health risks and financial loss."
  },
  {
    icon: <ShieldOff className="w-10 h-10 text-destructive" />,
    title: "Brand Erosion",
    description: "Counterfeits damage brand reputation, erode customer trust, and lead to significant revenue loss."
  },
  {
    icon: <AlertTriangle className="w-10 h-10 text-destructive" />,
    title: "Supply Chain Opacity",
    description: "Lack of transparency in supply chains makes it difficult to track products from source to consumer."
  }
];

export default function ProblemSection() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the title
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      // Animate the cards
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.from(card, {
            opacity: 0,
            x: -50,
            duration: 0.8,
            delay: index * 0.2,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={titleRef} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">The Pervasive Problem of Fakes</h2>
          <p className="mt-4 text-lg text-muted-foreground">The FMCG industry is plagued by challenges that affect both consumers and brands.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <div 
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="text-center p-6 bg-card rounded-lg border border-border/50 opacity-0"
            >
              <div className="flex justify-center mb-4">{problem.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{problem.title}</h3>
              <p className="text-muted-foreground">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
