
"use client";

import { useUser } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Sidebar, SidebarProvider, SidebarInset, SidebarTrigger, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { ShieldCheck, LayoutDashboard } from "lucide-react";
import { ShieldCheck as AppIcon, User } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useIsMobile } from "@/hooks/use-mobile";
import BottomNavbar from "@/components/dashboard/bottom-navbar";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <ShieldCheck className="h-12 w-12 animate-pulse text-primary" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      {!isMobile && (
        <Sidebar>
          <SidebarHeader>
              <div className="flex items-center gap-2">
                  <AppIcon className="w-6 h-6 text-primary" />
                  <span className="text-lg font-bold">FMCG ChainGuard</span>
              </div>
          </SidebarHeader>
          <SidebarContent>
              <SidebarMenu>
                  <SidebarMenuItem>
                      <SidebarMenuButton href="/dashboard/manufacturer" isActive={true}>
                          <LayoutDashboard />
                          Manufacturer
                      </SidebarMenuButton>
                  </SidebarMenuItem>
              </SidebarMenu>
          </SidebarContent>
        </Sidebar>
      )}
      <SidebarInset>
        <header className="flex items-center justify-between p-4 border-b">
            {isMobile ? <div></div> : <SidebarTrigger />}
            <div className="flex items-center gap-4">
                <ThemeToggle />
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/dashboard/manufacturer">
                        <User />
                    </Link>
                </Button>
            </div>
        </header>
        <main className="p-4 md:p-8 pb-24 lg:pb-8">{children}</main>
        {isMobile && <BottomNavbar />}
      </SidebarInset>
    </SidebarProvider>
  );
}
