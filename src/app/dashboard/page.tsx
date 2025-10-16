
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { ShieldCheck } from "lucide-react";

export default function DashboardRootPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.replace("/login");
      } else if (user.role) {
        router.replace(`/dashboard/${user.role}`);
      } else {
        router.replace("/dashboard/select-role");
      }
    }
  }, [user, loading, router]);

  return (
    <div className="flex h-screen items-center justify-center">
      <ShieldCheck className="h-12 w-12 animate-pulse text-primary" />
    </div>
  );
}
