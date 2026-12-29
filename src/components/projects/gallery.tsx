"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { Screenshot } from "@/types/content";

/** A swipeable strip on phones, a grid from tablets up, and one fullscreen viewer. */
export function Gallery({ shots, title }: { shots: Screenshot[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  const move = (step: number) =>
    setIndex((value) => (value === null ? null : (value + step + shots.length) % shots.length));

  const current = index === null ? undefined : shots[index];
  const many = shots.length > 1;

  return (
    <>
      <ul
        aria-label={`${title} screenshots`}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:p-0"
      >
        {shots.map((shot, position) => (
          <li
            key={shot.src}
            className={cn("shrink-0 snap-center md:w-auto", many ? "w-[85%]" : "w-full")}
          >
            <figure>
              <button
                type="button"
                aria-label={`View fullscreen: ${shot.alt}`}
                onClick={(event) => {
                  opener.current = event.currentTarget;
                  setIndex(position);
                }}
                className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border bg-surface-2"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(min-width: 1280px) 32rem, (min-width: 768px) 45vw, 85vw"
                  className={
                    shot.device === "mobile" ? "object-contain p-3" : "object-cover object-left-top"
                  }
                />
              </button>
              {shot.caption && (
                <figcaption className="mt-2.5 text-sm text-muted-foreground">
                  {shot.caption}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>

      <Dialog open={current !== undefined} onOpenChange={(open) => !open && setIndex(null)}>
        {current && index !== null && (
          <DialogContent
            className="inset-0 flex flex-col bg-background"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              opener.current?.focus();
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") move(1);
              if (event.key === "ArrowLeft") move(-1);
            }}
          >
            <div className="flex h-16 shrink-0 items-center justify-between gap-4 border-b px-4">
              <DialogTitle className="truncate font-medium">{title}</DialogTitle>
              <div className="flex items-center gap-2">
                <p aria-live="polite" className="text-sm text-muted-foreground tabular-nums">
                  <span className="sr-only">Image </span>
                  {index + 1} of {shots.length}
                </p>
                <DialogCloseButton label="Close viewer" />
              </div>
            </div>
            <div
              className="relative min-h-0 flex-1 touch-pan-y touch-pinch-zoom"
              onTouchStart={(event) => {
                const touch = event.touches[0];
                swipeStart.current =
                  touch && event.touches.length === 1
                    ? { x: touch.clientX, y: touch.clientY }
                    : null;
              }}
              onTouchEnd={(event) => {
                const start = swipeStart.current;
                const end = event.changedTouches[0];
                swipeStart.current = null;
                if (!start || !end || !many) return;
                const dx = end.clientX - start.x;
                if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(end.clientY - start.y)) {
                  move(dx < 0 ? 1 : -1);
                }
              }}
            >
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                draggable={false}
                className="animate-fade-in object-contain p-3 sm:px-20 sm:py-6"
              />
            </div>
            <div className="flex shrink-0 items-center gap-3 border-t p-3">
              {many && (
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Previous image"
                  onClick={() => move(-1)}
                >
                  <ChevronLeft aria-hidden="true" />
                </Button>
              )}
              <DialogDescription className="flex-1 text-center text-sm">
                {current.caption ?? current.alt}
              </DialogDescription>
              {many && (
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Next image"
                  onClick={() => move(1)}
                >
                  <ChevronRight aria-hidden="true" />
                </Button>
              )}
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
