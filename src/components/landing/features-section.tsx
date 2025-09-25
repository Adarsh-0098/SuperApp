"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { QrCode, Fingerprint, BrainCircuit, BotMessageSquare } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: <QrCode className="w-8 h-8 text-primary" />,
    title: "QR/NFC Scanning",
    description: "Embed unique digital identities into products via secure QR codes and NFC tags for easy verification."
  },
  {
    icon: <Fingerprint className="w-8 h-8 text-primary" />,
    title: "Blockchain Verification",
    description: "Utilize decentralized ledger technology to ensure product authenticity and supply chain integrity."
  },
  {
    icon: <BrainCircuit className="w-8 h-8 text-primary" />,
    title: "AI Anomaly Detection",
    description: "Leverage artificial intelligence to monitor supply chain data and detect irregularities in real-time."
  },
  {
    icon: <BotMessageSquare className="w-8 h-8 text-primary" />,
    title: "AI Chatbots",
    description: "Engage with customers, handle verification queries, and provide support through intelligent AI chatbots."
  }
];

export default function FeaturesSection() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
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

      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.from(card, {
            opacity: 0,
            y: 50,
            duration: 0.6,
            delay: 0.2 + index * 0.15,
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
        <div ref={titleRef} className="text-center mb-12 opacity-0">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Core Features of the SuperApp</h2>
          <p className="mt-4 text-lg text-muted-foreground">A suite of powerful tools to combat counterfeiting and build consumer trust.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              ref={el => cardsRef.current[index] = el}
              className="bg-card border-border/50 hover:border-primary/50 hover:box-glow-primary transition-all duration-300 opacity-0"
            >
              <CardHeader>
                <div className="mb-4">{feature.icon}</div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
