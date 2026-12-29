"use client";

import { Command } from "cmdk";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { SearchItem } from "@/lib/search";

const groups = ["Pages", "Projects", "Experience", "Articles", "Technologies"] as const;

export default function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [items, setItems] = useState<SearchItem[]>();
  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    fetch("/search-index.json")
      .then((response) => {
        if (!response.ok) throw new Error(`Search index returned ${response.status}`);
        return response.json() as Promise<SearchItem[]>;
      })
      .then(setItems)
      .catch(() => setFailed(true));
  }, []);

  useEffect(load, [load]);

  function go(href: string) {
    onOpenChange(false);
    router.push(href);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="inset-0 flex flex-col sm:inset-x-0 sm:top-[12vh] sm:bottom-auto sm:mx-auto sm:max-h-[70vh] sm:w-[min(40rem,calc(100vw-3rem))] sm:rounded-xl sm:border sm:shadow-2xl">
        <DialogTitle className="sr-only">Search the site</DialogTitle>
        <DialogDescription className="sr-only">
          Type to filter, use the arrow keys to move, and press Enter to open a result.
        </DialogDescription>
        <Command label="Search the site" loop className="flex min-h-0 flex-1 flex-col">
          <div className="flex shrink-0 items-center gap-3 border-b pr-2 pl-4">
            <Search aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
            <Command.Input
              autoFocus
              placeholder="Search pages, projects and technologies"
              className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
            <DialogCloseButton label="Close search" />
          </div>
          <Command.List className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2">
            {failed ? (
              <div role="alert" className="px-3 py-8 text-muted-foreground">
                Search could not load.{" "}
                <button
                  type="button"
                  className="font-medium text-link"
                  onClick={() => {
                    setFailed(false);
                    load();
                  }}
                >
                  Try again
                </button>
              </div>
            ) : !items ? (
              <Command.Loading className="px-3 py-8 text-muted-foreground">
                Loading search…
              </Command.Loading>
            ) : (
              <>
                <Command.Empty className="px-3 py-8 text-muted-foreground">
                  No matches. Try a project, company or technology.
                </Command.Empty>
                {groups.map((group) => {
                  const entries = items.filter((item) => item.group === group);
                  if (entries.length === 0) return null;
                  return (
                    <Command.Group
                      key={group}
                      heading={group}
                      className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-4 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:text-sm [&_[cmdk-group-heading]]:text-muted-foreground"
                    >
                      {entries.map((item) => (
                        <Command.Item
                          key={item.label}
                          value={`${group} ${item.label}`}
                          keywords={item.detail ? [item.detail] : undefined}
                          onSelect={() => go(item.href)}
                          className="flex min-h-11 items-center justify-between gap-4 rounded-lg px-3 py-2 data-[selected=true]:bg-surface-2"
                        >
                          <span>{item.label}</span>
                          <span className="hidden shrink-0 text-sm text-muted-foreground sm:inline">
                            {item.detail}
                          </span>
                        </Command.Item>
                      ))}
                    </Command.Group>
                  );
                })}
              </>
            )}
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
