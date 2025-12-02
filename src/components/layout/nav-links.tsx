"use client";

import {
  BarChart3,
  BookOpen,
  MapPin,
  Scan,
  Trophy,
  Users,
} from "lucide-react";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Analyzer", icon: Scan },
  { href: "/guide", label: "Guide", icon: BookOpen },
  { href: "/locator", label: "Locator", icon: MapPin },
  { href: "/challenges", label: "Challenges", icon: Trophy },
  { href: "/tracking", label: "Tracking", icon: BarChart3 },
  { href: "/community", label: "Community", icon: Users },
];

export function NavLinks() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {links.map((link) => (
        <SidebarMenuItem key={link.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === link.href}
            tooltip={{ children: link.label }}
          >
            <Link href={link.href}>
              <link.icon />
              <span>{link.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
