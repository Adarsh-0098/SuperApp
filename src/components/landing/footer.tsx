import { ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <ShieldCheck className="w-6 h-6 text-primary" />
            <span className="text-lg font-bold">FMCG ChainGuard</span>
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} FMCG ChainGuard. All rights reserved.</p>
            <p className="text-sm text-muted-foreground">Contact: info@fmcgchainguard.com</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
