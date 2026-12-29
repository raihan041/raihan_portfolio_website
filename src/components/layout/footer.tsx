import Link from "next/link";
import { profile } from "@/content/profile";
import { getNavigation } from "@/lib/content";

export function Footer() {
  return (
    <footer className="mt-24 border-t print:hidden">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="font-semibold">{profile.name}</p>
          <p className="mt-1 text-muted-foreground">{profile.title}</p>
          <p className="text-muted-foreground">{profile.location}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 md:grid-cols-4">
            {getNavigation().map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-11 items-center text-muted-foreground hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
