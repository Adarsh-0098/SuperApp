
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, User, Truck, Store } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  {
    href: "/dashboard/manufacturer",
    icon: LayoutDashboard,
    label: "Dashboard",
  },
  {
    href: "/dashboard/distributor",
    icon: Truck,
    label: "Distributor",
    disabled: true,
  },
   {
    href: "/dashboard/retailer",
    icon: Store,
    label: "Retailer",
    disabled: true,
  },
  {
    href: "/dashboard/profile",
    icon: User,
    label: "Profile",
  },
];

export default function BottomNavbar() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 z-50 w-full h-16 bg-background border-t border-border">
      <div className="grid h-full max-w-lg grid-cols-4 mx-auto font-medium">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.disabled ? "#" : item.href}
            className={cn(
              "inline-flex flex-col items-center justify-center px-5 hover:bg-muted group",
              pathname.startsWith(item.href) ? "text-primary" : "text-muted-foreground",
              item.disabled && "pointer-events-none opacity-50"
            )}
          >
            <item.icon className="w-5 h-5 mb-1" />
            <span className="text-sm">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
