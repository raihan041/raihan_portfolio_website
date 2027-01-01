"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useMediaQuery } from "@/lib/use-media-query";
import { cn } from "@/lib/utils";
import type { Screenshot } from "@/types/content";

const slideDuration = 5000;

/**
 * One framed image at a time, with arrows or a swipe to move, and a fullscreen viewer.
 * It advances by itself until paused. Visitors who prefer reduced motion start paused.
 */
export function Gallery({ shots, title }: { shots: Screenshot[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const [slide, setSlide] = useState(0);
  const strip = useRef<HTMLUListElement | null>(null);
  const settle = useRef<number | undefined>(undefined);

  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)", true);
  /** The visitor's own choice, once they have used the pause button. */
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const playing = choice === null ? !reducedMotion : choice === "play";
  const advancing = playing && !held && inView && index === null && shots.length > 1;

  useEffect(() => {
    const element = strip.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!advancing) return;
    const timer = window.setTimeout(() => {
      const next = (slide + 1) % shots.length;
      setSlide(next);
      strip.current?.scrollTo({ left: next * strip.current.clientWidth });
    }, slideDuration);
    return () => window.clearTimeout(timer);
  }, [advancing, slide, shots.length]);

  const show = (step: number) => {
    const next = (slide + step + shots.length) % shots.length;
    setSlide(next);
    strip.current?.scrollTo({ left: next * strip.current.clientWidth });
    return next;
  };
  /** Moves the viewer and keeps the frame behind it on the same image. */
  const move = (step: number) => setIndex(show(step));

  const current = index === null ? undefined : shots[index];
  const many = shots.length > 1;

  return (
    <>
      <div
        role="group"
        aria-label={`${title} screenshots`}
        className="overflow-hidden rounded-xl border bg-surface-2"
      >
        <ul
          ref={strip}
          className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto motion-safe:scroll-smooth"
          // Hold still while someone is looking closely at an image.
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={(event) => event.target.matches(":focus-visible") && setHeld(true)}
          onBlur={() => setHeld(false)}
          onScroll={(event) => {
            // Wait until the movement stops, so the counter does not run through every image.
            const { currentTarget: list } = event;
            window.clearTimeout(settle.current);
            settle.current = window.setTimeout(
              () => setSlide(Math.round(list.scrollLeft / list.clientWidth)),
              120,
            );
          }}
        >
          {shots.map((shot, position) => (
            <li key={shot.src} className="w-full shrink-0 snap-center snap-always">
              <button
                type="button"
                aria-label={`View fullscreen: ${shot.alt}`}
                // Only the visible image is a tab stop. The arrows reach the others.
                tabIndex={position === slide ? 0 : -1}
                onClick={() => {
                  setSlide(position);
                  setIndex(position);
                }}
                className="relative block aspect-[16/10] w-full cursor-zoom-in -outline-offset-4"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(min-width: 1280px) 56rem, (min-width: 768px) 70vw, 100vw"
                  className={cn("object-contain", shot.device === "mobile" && "p-3")}
                />
              </button>
            </li>
          ))}
        </ul>
        {(many || shots[0]?.caption) && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-background p-3 sm:flex-nowrap">
            {many && (
              <Button
                variant="outline"
                size="icon"
                aria-label="Previous screenshot"
                onClick={() => show(-1)}
              >
                <ChevronLeft aria-hidden="true" />
              </Button>
            )}
            <div
              aria-live={playing ? "off" : "polite"}
              className="order-first w-full min-w-0 text-center text-sm sm:order-none sm:w-auto sm:flex-1"
            >
              {/* Captions share one cell, so the page below does not move when they change. */}
              <div className="grid items-center">
                {shots.map((shot, position) => (
                  <p
                    key={shot.src}
                    className={cn("[grid-area:1/1]", position !== slide && "invisible")}
                  >
                    {shot.caption}
                  </p>
                ))}
              </div>
              {many && (
                <p className="text-muted-foreground tabular-nums">
                  <span className="sr-only">Image </span>
                  {slide + 1} of {shots.length}
                </p>
              )}
            </div>
            {many && (
              <Button
                variant="outline"
                size="icon"
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                onClick={() => setChoice(playing ? "pause" : "play")}
              >
                {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
              </Button>
            )}
            {many && (
              <Button
                variant="outline"
                size="icon"
                aria-label="Next screenshot"
                onClick={() => show(1)}
              >
                <ChevronRight aria-hidden="true" />
              </Button>
            )}
          </div>
        )}
      </div>

      <Dialog open={current !== undefined} onOpenChange={(open) => !open && setIndex(null)}>
        {current && index !== null && (
          <DialogContent
            className="inset-0 flex flex-col bg-background"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              strip.current?.children[slide]
                ?.querySelector("button")
                ?.focus({ preventScroll: true });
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
