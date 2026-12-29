"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { ArchitectureDesign } from "@/types/content";

const Skeleton = () => (
  <div className="flex size-full items-center justify-center text-muted-foreground">
    Loading diagram…
  </div>
);

const DiagramCanvas = dynamic(() => import("./diagram-canvas"), { ssr: false, loading: Skeleton });

/** Holds back React Flow until the diagram is close to the viewport. */
export function DiagramLoader({ design }: { design: ArchitectureDesign }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "50px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-[42rem] overflow-hidden rounded-xl border bg-surface lg:h-[34rem]">
      {near ? <DiagramCanvas design={design} /> : <Skeleton />}
    </div>
  );
}
