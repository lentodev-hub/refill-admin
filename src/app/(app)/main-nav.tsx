
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Bell, Home, ShoppingCart, Store, Users, Gift, Settings, BarChart, Banknote, LifeBuoy } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const navItems = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  { href: "/orders", icon: ShoppingCart, label: "Orders" },
  { href: "/users", icon: Users, label: "Users" },
  { href: "/vendors", icon: Store, label: "Vendors" },
  { href: "/finance", icon: Banknote, label: "Finance" },
  { href: "/withdrawals", icon: Banknote, label: "Withdrawals" },
  { href: "/support", icon: LifeBuoy, label: "Support" },
  { href: "/loyalty", icon: Gift, label: "Loyalty & Rewards" },
  { href: "/notifications", icon: Bell, label: "Notifications" },
  { href: "/reports", icon: BarChart, label: "Reports & Analytics" },
  { href: "/settings", icon: Settings, label: "Settings & Security" },
]

export function MainNav({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  const pathname = usePathname()

  return (
    <nav className={cn("flex flex-col", className)} {...props}>
      <SidebarMenu>
        {navItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href}>
              <SidebarMenuButton
                isActive={pathname.startsWith(item.href)}
                tooltip={{ children: item.label, side:"right", align:"center" }}
              >
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </nav>
  )
}
