"use client";

import { AnimatePresence, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { BookingDemoContent } from "@/content/booking-demo";
import { cn } from "@/lib/utils";

const loadMotion = () => import("@/lib/motion-features").then((module) => module.default);

type Phase = "idle" | "sent" | "checked" | "done";
type Customer = "A" | "B";

/** A small simulation of the race that causes double bookings. */
export function BookingDemo({ content }: { content: BookingDemoContent }) {
  const [guarded, setGuarded] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [winner, setWinner] = useState<Customer>("A");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const stop = () => timers.current.forEach(clearTimeout);
  useEffect(() => stop, []);

  function reset(nextGuarded: boolean) {
    stop();
    setGuarded(nextGuarded);
    setPhase("idle");
  }

  function run() {
    stop();
    setWinner(Math.random() < 0.5 ? "A" : "B");
    setPhase("sent");
    timers.current = [
      setTimeout(() => setPhase("checked"), 700),
      setTimeout(() => setPhase("done"), 1500),
    ];
  }

  const { resources, times, contested, booked } = content;
  const loser: Customer = winner === "A" ? "B" : "A";
  const confirmed: Customer[] = guarded ? [winner] : ["A", "B"];

  const status = {
    idle: content.status.idle,
    sent: content.status.sent,
    checked: guarded ? content.status.checkedGuarded : content.status.checked,
    done: guarded
      ? content.status.doneGuarded.replace("{winner}", winner).replace("{loser}", loser)
      : content.status.done,
  }[phase];

  const chip = (customer: Customer, className: string) => (
    <m.span
      key={customer}
      layout={false}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.22 }}
      className={cn(
        "flex min-w-0 flex-1 items-center justify-center rounded-md text-sm font-medium",
        className,
      )}
    >
      {customer}
    </m.span>
  );

  return (
    <LazyMotion features={loadMotion} strict>
      <MotionConfig reducedMotion="user">
        <div className="rounded-xl border bg-surface p-4 sm:p-6">
          <div
            role="group"
            aria-label="Booking approach"
            className="grid grid-cols-2 gap-1 rounded-lg bg-surface-2 p-1"
          >
            {[false, true].map((value) => (
              <button
                key={String(value)}
                type="button"
                aria-pressed={guarded === value}
                onClick={() => reset(value)}
                className="min-h-11 rounded-md px-3 py-1.5 text-[0.9375rem] font-medium text-muted-foreground aria-pressed:bg-background aria-pressed:text-foreground"
              >
                {value ? content.guardedLabel : content.unguardedLabel}
              </button>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="mt-5 grid grid-cols-[4.5rem_repeat(4,minmax(0,1fr))] gap-1.5 text-sm sm:grid-cols-[6rem_repeat(4,minmax(0,1fr))]"
          >
            <span />
            {times.map((time) => (
              <span key={time} className="pb-1 text-center text-muted-foreground tabular-nums">
                {time}
              </span>
            ))}
            {resources.map((resource, row) => (
              <div key={resource} className="contents">
                <span className="flex h-12 items-center text-muted-foreground">{resource}</span>
                {times.map((time, col) => {
                  const isContested = contested.row === row && contested.col === col;
                  const isBooked = booked.some((slot) => slot.row === row && slot.col === col);
                  const conflict = isContested && phase === "done" && !guarded;
                  return (
                    <span
                      key={time}
                      className={cn(
                        "flex h-12 gap-1 rounded-lg p-1 transition-colors",
                        isBooked ? "bg-surface-2" : "border border-dashed",
                        isContested && "border-2 border-solid border-primary",
                        conflict && "border-danger",
                        isContested && phase === "done" && guarded && "border-accent",
                      )}
                    >
                      <AnimatePresence initial={false}>
                        {isContested &&
                          phase !== "idle" &&
                          (phase === "done" ? confirmed : (["A", "B"] as Customer[])).map(
                            (customer) =>
                              chip(
                                customer,
                                conflict
                                  ? "bg-danger/15 text-danger-text"
                                  : phase === "done"
                                    ? "bg-accent/15 text-accent-text"
                                    : "bg-primary/15 text-primary-text",
                              ),
                          )}
                      </AnimatePresence>
                    </span>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-4 sm:min-h-14 sm:flex-row sm:items-center">
            <Button onClick={run} disabled={phase === "sent" || phase === "checked"}>
              {phase === "done" ? content.againLabel : content.runLabel}
            </Button>
            <p role="status" className="min-h-12 text-[0.9375rem] text-muted-foreground sm:min-h-0">
              {status}
            </p>
          </div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
