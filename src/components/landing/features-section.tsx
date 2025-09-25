import { QrCode, Fingerprint, BrainCircuit, BotMessageSquare } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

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
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Core Features of the SuperApp</h2>
          <p className="mt-4 text-lg text-muted-foreground">A suite of powerful tools to combat counterfeiting and build consumer trust.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card border-border/50 hover:border-primary/50 hover:box-glow-primary transition-all duration-300">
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
