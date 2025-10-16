
"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState, createContext, useContext } from "react";
import { Sidebar, SidebarProvider, SidebarInset, SidebarTrigger, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { ShieldCheck, LayoutDashboard, Truck, Store, User as UserIcon } from "lucide-react";
import { ShieldCheck as AppIcon } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useIsMobile } from "@/hooks/use-mobile";
import BottomNavbar from "@/components/dashboard/bottom-navbar";
import { AuthProvider, useAuth } from "@/context/auth-context";

function ClientThemeToggle() {
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    return <ThemeToggle />;
}

function DashboardCoreLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    } else if (!loading && user && !user.role && pathname !== '/dashboard/select-role') {
      router.push('/dashboard/select-role');
    }
  }, [user, loading, pathname, router]);

  if (loading || !user) {
    return (
        <div className="flex h-screen items-center justify-center">
            <ShieldCheck className="h-12 w-12 animate-pulse text-primary" />
        </div>
    );
  }

  if (pathname === '/dashboard/select-role') {
    return <>{children}</>;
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
                      <SidebarMenuButton href="/dashboard/manufacturer" isActive={pathname.startsWith('/dashboard/manufacturer')}>
                          <LayoutDashboard />
                          Manufacturer
                      </SidebarMenuButton>
                  </SidebarMenuItem>
                   <SidebarMenuItem>
                      <SidebarMenuButton href="/dashboard/distributor" isActive={pathname.startsWith('/dashboard/distributor')} disabled>
                          <Truck />
                          Distributor
                      </SidebarMenuButton>
                  </SidebarMenuItem>
                   <SidebarMenuItem>
                      <SidebarMenuButton href="/dashboard/retailer" isActive={pathname.startsWith('/dashboard/retailer')} disabled>
                          <Store />
                          Retailer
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
                <ClientThemeToggle />
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/dashboard/profile">
                        <UserIcon />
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


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
    return (
        <AuthProvider>
            <DashboardCoreLayout>{children}</DashboardCoreLayout>
        </AuthProvider>
    )
}
