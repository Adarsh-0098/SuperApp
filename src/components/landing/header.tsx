
"use client";

import { ShieldCheck, User } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Header() {
  const user = true; // Mock user
  const isUserLoading = false; // Mock loading state

  return (
    <header className="fixed top-0 left-0 right-0 z-20 bg-background/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <ShieldCheck className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-glow-primary">FMCG ChainGuard</span>
          </Link>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            {!isUserLoading && (
              <>
                {user ? (
                  <Button variant="ghost" size="icon" asChild>
                    <Link href="/dashboard/manufacturer">
                      <User />
                    </Link>
                  </Button>
                ) : (
                  <Button asChild>
                    <Link href="/dashboard/manufacturer">Login</Link>
                  </Button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
