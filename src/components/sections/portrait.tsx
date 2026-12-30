import Image from "next/image";
import { IrisPortrait } from "@/components/ui/iris-mark";
import { profile } from "@/content/profile";
import { getProfilePhoto } from "@/lib/images";
import { cn } from "@/lib/utils";

/** The photograph when one exists, otherwise the ringed monogram. */
export function Portrait({
  className,
  sizes,
  priority,
}: {
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  const photo = getProfilePhoto();
  return (
    <div
      className={cn(
        "relative aspect-square overflow-hidden rounded-2xl border bg-surface",
        className,
      )}
    >
      {photo ? (
        <Image
          src={photo}
          alt={`Portrait of ${profile.name}`}
          fill
          sizes={sizes}
          preload={priority}
          fetchPriority={priority ? "high" : undefined}
          className="object-cover"
        />
      ) : (
        <IrisPortrait initials={profile.initials} className="size-full p-[4%]" />
      )}
    </div>
  );
}
