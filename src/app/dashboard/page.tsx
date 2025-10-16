
"use client";

import { ShieldCheck } from "lucide-react";

// This page acts as a loading fallback for the /dashboard route.
// The logic in the layout.tsx will handle redirecting the user to the correct page.
export default function DashboardRootPage() {
  return (
    <div className="flex h-screen items-center justify-center">
      <ShieldCheck className="h-12 w-12 animate-pulse text-primary" />
    </div>
  );
}
