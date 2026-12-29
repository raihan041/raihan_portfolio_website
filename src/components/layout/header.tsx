import Link from "next/link";
import { CommandTrigger } from "@/components/navigation/command-trigger";
import { MobileMenu } from "@/components/navigation/mobile-menu";
import { NavLinks } from "@/components/navigation/nav-links";
import { ThemeSwitcher } from "@/components/navigation/theme-switcher";
import { buttonVariants } from "@/components/ui/button";
import { SiteMark } from "@/components/ui/site-mark";
import { profile } from "@/content/profile";
import { siteConfig } from "@/content/site";
import { getNavigation, isLive } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Header() {
  const items = getNavigation();
  return (
    <header className="sticky top-0 z-40 border-b bg-background print:hidden">
      <div className="container-page flex h-16 items-center gap-2">
        <Link
          href="/"
          aria-label={`${profile.name}, home`}
          className="mr-auto flex h-11 items-center gap-2.5 font-semibold tracking-tight whitespace-nowrap"
        >
          <SiteMark className="size-8" />
          {profile.name}
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks items={items.filter((item) => item.primary)} />
        </nav>
        <div className="flex items-center gap-0.5 max-lg:-mr-2.5 lg:ml-2 lg:gap-1.5">
          {siteConfig.search && <CommandTrigger />}
          <ThemeSwitcher />
          {isLive("recruiter") && (
            <Link
              href="/recruiter"
              className={cn(buttonVariants({ size: "sm" }), "hidden lg:inline-flex")}
            >
              Recruiter view
            </Link>
          )}
          <MobileMenu items={items} />
        </div>
      </div>
    </header>
  );
}
