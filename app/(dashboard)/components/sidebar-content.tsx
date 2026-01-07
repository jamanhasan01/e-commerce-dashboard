"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

import {
  LayoutDashboard,
  ShoppingCart,
  ShoppingBag,
  Users,
  UserCog,
  BadgePercent,
  BarChart3,
  FileText,
  Settings,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/* =============================== Nav ================================ */
const navItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    children: [{ label: "Overview", href: "/dashboard" }],
  },
  {
    label: "Orders",
    icon: ShoppingCart,
    children: [{ label: "All Orders", href: "/dashboard/orders" }],
  },
  {
    label: "Products",
    icon: ShoppingBag,
    children: [{ label: "All Products", href: "/dashboard/products" }],
  },
  {
    label: "Customers",
    icon: Users,
    children: [{ label: "Customer List", href: "/dashboard/customers" }],
  },
  {
    label: "Users",
    icon: UserCog,
    children: [{ label: "Admin Users", href: "/dashboard/users" }],
  },
  {
    label: "Marketing",
    icon: BadgePercent,
    children: [{ label: "Campaigns", href: "/dashboard/marketing" }],
  },
  {
    label: "Reports",
    icon: BarChart3,
    children: [{ label: "Sales Reports", href: "/dashboard/reports" }],
  },
  {
    label: "Content",
    icon: FileText,
    children: [{ label: "Pages", href: "/dashboard/pages" }],
  },
  {
    label: "Settings",
    icon: Settings,
    children: [{ label: "Store Settings", href: "/dashboard/settings" }],
  },
];

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  const defaultOpen = navItems
    .filter((item) =>
      item.children.some((child) => pathname.startsWith(child.href))
    )
    .map((item) => item.label);

  return (
    <div className="w-64 bg-primary text-primary-foreground h-full flex flex-col">
      {/* Logo */}
      <div className="h-16 px-6 flex items-center text-lg font-semibold border-b border-white/10">
        Admin Panel
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-4">
      <Accordion
  type="single"
  collapsible
  defaultValue={defaultOpen[0]}
>

          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <AccordionItem
                key={item.label}
                value={item.label}
                className="border-none"
              >
                <AccordionTrigger
                  className="h-9 px-2 text-sm font-medium text-white [&>svg]:text-white [&>svg]:opacity-80"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 opacity-80" />
                    {item.label}
                  </span>
                </AccordionTrigger>

                <AccordionContent className="pt-1">
                  <div className="ml-7 space-y-1">
                    {item.children.map((child) => {
                      const active = pathname === child.href;

                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={onNavigate}
                          className={clsx(
                            "flex items-center h-8 px-3 text-sm rounded-sm",
                            active
                              ? "bg-white/15 font-medium"
                              : "hover:bg-white/5"
                          )}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </nav>
    </div>
  );
}
