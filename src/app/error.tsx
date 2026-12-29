"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => console.error(error), [error]);
  return (
    <div role="alert" className="container-page py-20">
      <h1 className="text-title leading-tight font-semibold">This page could not load</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Try again. If it keeps failing, the rest of the site should still work.
      </p>
      <Button onClick={reset} className="mt-8">
        Try again
      </Button>
    </div>
  );
}
