"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { QrCode, Fingerprint, BrainCircuit, BotMessageSquare, ShieldOff, AlertTriangle, PackageX, CheckCircle, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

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

const features = [
  {
    icon: <QrCode className="w-8 h-8 text-primary" />,
    title: "QR/NFC Scanning",
    description: "Embed unique digital identities into products for easy verification.",
    id: "feature1"
  },
  {
    icon: <Fingerprint className="w-8 h-8 text-primary" />,
    title: "Blockchain Verification",
    description: "Utilize decentralized ledger technology to ensure product authenticity.",
    id: "feature2"
  },
  {
    icon: <BrainCircuit className="w-8 h-8 text-primary" />,
    title: "AI Anomaly Detection",
    description: "Leverage AI to monitor supply chain data and detect irregularities.",
    id: "feature3"
  },
  {
    icon: <BotMessageSquare className="w-8 h-8 text-primary" />,
    title: "AI Chatbots",
    description: "Engage with customers and provide support through intelligent AI chatbots.",
    id: "feature4"
  }
];

const sectionsContent = [
    {
        id: "problem",
        title: "The Pervasive Problem of Fakes",
        subtitle: "The FMCG industry is plagued by challenges that affect both consumers and brands.",
        type: "problem",
        content: problems,
    },
    {
        id: "solution",
        title: "Our Revolutionary Solution",
        subtitle: "FMCG ChainGuard leverages a powerful combination of technologies to create an unbreakable chain of trust.",
        type: "solution",
        content: [
            {
                icon: <CheckCircle className="w-6 h-6 text-accent mr-4 mt-1 shrink-0" />,
                title: "Immutable Ledger",
                description: "Every product journey is recorded on a tamper-proof blockchain."
            },
            {
                icon: <CheckCircle className="w-6 h-6 text-accent mr-4 mt-1 shrink-0" />,
                title: "Instant Verification",
                description: "Consumers can instantly verify product authenticity with a simple scan."
            },
            {
                icon: <CheckCircle className="w-6 h-6 text-accent mr-4 mt-1 shrink-0" />,
                title: "AI-Powered Insights",
                description: "Our platform analyzes supply chain data to proactively identify potential threats."
            }
        ],
        specialCard: {
            icon: <Zap className="w-24 h-24 text-primary animate-pulse" />,
            title: "The SuperApp",
            description: "One app to secure, verify, and engage with your favorite brands."
        }
    },
    {
        id: "features",
        title: "Core Features of the SuperApp",
        subtitle: "A suite of powerful tools to combat counterfeiting and build consumer trust.",
        type: "features",
        content: features,
    }
]

export default function InfoSections() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const sections = gsap.utils.toArray<HTMLElement>('.info-section');
    
    const ctx = gsap.context(() => {
      sections.forEach((section, i) => {
        const sectionContent = section.querySelector('.section-content');
        
        gsap.from(sectionContent, {
          opacity: 0,
          x: i % 2 === 0 ? -100 : 100,
          duration: 1,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "bottom 90%",
            toggleActions: "play none none reverse",
          }
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="info-sections-container relative overflow-x-hidden">
      {sectionsContent.map((section, index) => (
        <section key={section.id} id={section.id} className="info-section py-24">
          <div className="section-content container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">{section.title}</h2>
            <p className="text-lg text-muted-foreground mb-12">{section.subtitle}</p>

            {section.type === "problem" && (
              <div className="grid md:grid-cols-3 gap-8">
                {section.content.map((item, i) => (
                  <div key={i} className="text-center p-6 bg-card/50 rounded-lg border border-border/50 backdrop-blur-sm">
                    <div className="flex justify-center mb-4">{item.icon}</div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            )}

            {section.type === "solution" && section.specialCard && (
              <div className="grid lg:grid-cols-2 gap-12 items-center text-left">
                <div>
                   <ul className="space-y-4">
                    {section.content.map((item: any, i: number) => (
                      <li key={i} className="flex items-start">
                        {item.icon}
                        <span><span className="font-semibold text-accent">{item.title}:</span> {item.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-center">
                  <Card className="relative p-8 border-2 border-primary/50 bg-background/30 backdrop-blur-sm box-glow-primary">
                    <CardContent className="flex flex-col items-center justify-center text-center">
                      {section.specialCard.icon}
                      <h3 className="mt-6 text-2xl font-bold">{section.specialCard.title}</h3>
                      <p className="mt-2 text-muted-foreground">{section.specialCard.description}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
            
            {section.type === "features" && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {section.content.map((feature, i) => (
                        <Card id={feature.id} key={i} className="p-6 bg-card/50 rounded-lg border border-border/50 backdrop-blur-sm">
                           <CardContent className="flex flex-col items-center text-center p-0">
                             <div className="mb-4 flex justify-center">{feature.icon}</div>
                             <h3 className="text-xl font-semibold">{feature.title}</h3>
                             <p className="text-sm text-muted-foreground mt-2">{feature.description}</p>
                           </CardContent>
                        </Card>
                    ))}
                </div>
            )}

          </div>
        </section>
      ))}
    </div>
  );
}
