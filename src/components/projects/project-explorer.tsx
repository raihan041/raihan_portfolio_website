"use client";

import { Search } from "lucide-react";
import { AnimatePresence, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/section";
import { cn } from "@/lib/utils";

const loadMotion = () => import("@/lib/motion-features").then((module) => module.default);

export interface ExplorerItem {
  slug: string;
  featured: boolean;
  categories: string[];
  technologies: string[];
  searchText: string;
  /** Rendered on the server, so covers and copy add no client code. */
  card: React.ReactNode;
}

const field =
  "h-12 w-full rounded-lg border border-border-strong bg-surface px-3.5 text-base text-foreground";

export function ProjectExplorer({ items }: { items: ExplorerItem[] }) {
  const params = useSearchParams();
  const category = params.get("category") ?? "";
  const tech = params.get("tech") ?? "";
  const urlQuery = params.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  const [syncedQuery, setSyncedQuery] = useState(urlQuery);

  // Follow the URL when it changes from outside, such as the back button or search palette.
  if (urlQuery !== syncedQuery) {
    setSyncedQuery(urlQuery);
    if (urlQuery !== query.trim()) setQuery(urlQuery);
  }

  function update(changes: Record<string, string>) {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const search = next.toString();
    window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
  }

  function clear() {
    setQuery("");
    window.history.replaceState(null, "", window.location.pathname);
  }

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = items.filter(
    (item) =>
      (!category || item.categories.includes(category)) &&
      (!tech || item.technologies.includes(tech)) &&
      words.every((word) => item.searchText.includes(word)),
  );
  const filtered = Boolean(category || tech || words.length);
  const categories = [...new Set(items.flatMap((item) => item.categories))].sort();
  const technologies = [...new Set(items.flatMap((item) => item.technologies))].sort();
  const count = `${results.length} ${results.length === 1 ? "project" : "projects"}`;

  return (
    <div>
      <search className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_16rem]">
        <div className="relative sm:col-span-2 lg:col-span-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-muted-foreground"
          />
          <input
            type="search"
            aria-label="Search projects"
            placeholder="Search projects"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              update({ q: event.target.value.trim() });
            }}
            className={cn(field, "pl-11 placeholder:text-muted-foreground")}
          />
        </div>
        <select
          aria-label="Category"
          value={category}
          onChange={(event) => update({ category: event.target.value })}
          className={cn(field, "lg:hidden")}
        >
          <option value="">All categories</option>
          {categories.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <select
          aria-label="Technology"
          value={tech}
          onChange={(event) => update({ tech: event.target.value })}
          className={field}
        >
          <option value="">All technologies</option>
          {technologies.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <div
          role="group"
          aria-label="Category"
          className="hidden flex-wrap gap-2 lg:col-span-2 lg:flex"
        >
          {["", ...categories].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => update({ category: name })}
              className="h-11 rounded-lg border px-4 text-[0.9375rem] transition-colors hover:border-border-strong aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
            >
              {name || "All"}
            </button>
          ))}
        </div>
      </search>

      <div className="mt-6 flex min-h-11 items-center gap-4">
        <p role="status" className="text-muted-foreground">
          {count}
        </p>
        {filtered && (
          <Button variant="ghost" size="sm" onClick={clear}>
            Clear filters
          </Button>
        )}
      </div>

      <LazyMotion features={loadMotion} strict>
        <MotionConfig reducedMotion="user">
          {results.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                title="No projects match"
                action={
                  <Button variant="outline" onClick={clear}>
                    Show all projects
                  </Button>
                }
              >
                Try a broader search or remove a filter.
              </EmptyState>
            </div>
          ) : filtered ? (
            <Grid title="Results" hiddenTitle items={results} />
          ) : (
            <>
              <Grid title="Featured projects" items={results.filter((item) => item.featured)} />
              <Grid title="More projects" items={results.filter((item) => !item.featured)} />
            </>
          )}
        </MotionConfig>
      </LazyMotion>
    </div>
  );
}

function Grid({
  title,
  hiddenTitle,
  items,
}: {
  title: string;
  hiddenTitle?: boolean;
  items: ExplorerItem[];
}) {
  if (items.length === 0) return null;
  return (
    <section aria-label={title} className="mt-4 mb-14">
      <h2 className={hiddenTitle ? "sr-only" : "mb-5 text-heading font-semibold"}>{title}</h2>
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence initial={false} mode="popLayout">
          {items.map((item) => (
            <m.li
              key={item.slug}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.18 }}
            >
              {item.card}
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}
