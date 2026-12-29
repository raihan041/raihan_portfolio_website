"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { NavItem } from "@/content/navigation";
import { cn } from "@/lib/utils";

export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        aria-label="Open menu"
        className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "lg:hidden")}
      >
        <Menu aria-hidden="true" />
      </DialogTrigger>
      <DialogContent className="inset-0 flex flex-col overflow-y-auto bg-background">
        <div className="container-page flex h-16 shrink-0 items-center justify-between">
          <DialogTitle className="text-lg font-semibold">Menu</DialogTitle>
          <DialogDescription className="sr-only">All pages on this site</DialogDescription>
          <DialogCloseButton label="Close menu" className="-mr-2.5" />
        </div>
        <nav aria-label="Mobile" className="container-page animate-rise-in pt-2 pb-10">
          <ul>
            {[{ label: "Home", href: "/", description: "" }, ...items].map((item) => (
              <li key={item.href} className="border-b">
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 flex-wrap items-baseline justify-between gap-x-4 py-3 aria-[current=page]:text-primary-text"
                >
                  <span className="text-xl font-medium">{item.label}</span>
                  <span className="text-sm text-muted-foreground">{item.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </DialogContent>
    </Dialog>
  );
}
