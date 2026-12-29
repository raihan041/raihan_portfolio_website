"use client";

import { X } from "lucide-react";
import { Dialog as Primitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./button";

export const Dialog = Primitive.Root;
export const DialogTrigger = Primitive.Trigger;
export const DialogTitle = Primitive.Title;
export const DialogDescription = Primitive.Description;

/** Unstyled position: callers place the panel. Focus trap and Escape come from Radix. */
export function DialogContent({
  className,
  overlayClassName,
  children,
  ...props
}: ComponentProps<typeof Primitive.Content> & { overlayClassName?: string }) {
  return (
    <Primitive.Portal>
      <Primitive.Overlay
        className={cn("fixed inset-0 z-50 animate-fade-in bg-[#050914]/70", overlayClassName)}
      />
      <Primitive.Content
        className={cn("fixed z-50 animate-fade-in bg-surface focus:outline-none", className)}
        {...props}
      >
        {children}
      </Primitive.Content>
    </Primitive.Portal>
  );
}

export function DialogCloseButton({
  label = "Close",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <Primitive.Close
      aria-label={label}
      className={cn(buttonVariants({ variant: "ghost", size: "icon" }), className)}
    >
      <X aria-hidden="true" />
    </Primitive.Close>
  );
}
