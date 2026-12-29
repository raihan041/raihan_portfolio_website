"use client";

import { Search } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const CommandPalette = dynamic(() => import("./command-palette"), { ssr: false });

const noSubscription = () => () => {};
const isMac = () => /Mac|iPhone|iPad/.test(navigator.userAgent);

export function CommandTrigger() {
  const [open, setOpen] = useState(false);
  // Stays mounted after first use, so the closing dialog can return focus.
  const [used, setUsed] = useState(false);
  const mac = useSyncExternalStore(noSubscription, isMac, () => false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey) && !event.altKey) {
        event.preventDefault();
        setUsed(true);
        setOpen((value) => !value);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-label="Search the site"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K"
        onClick={() => {
          setUsed(true);
          setOpen(true);
        }}
        className={cn(
          "inline-flex size-11 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground",
          "xl:w-auto xl:gap-3 xl:border xl:px-3",
        )}
      >
        <Search aria-hidden="true" className="size-[1.125rem] xl:size-4" />
        <span className="hidden text-sm xl:inline">Search</span>
        <kbd aria-hidden="true" className="hidden font-sans text-xs xl:inline">
          {mac ? "⌘ K" : "Ctrl K"}
        </kbd>
      </button>
      {used && <CommandPalette open={open} onOpenChange={setOpen} />}
    </>
  );
}
