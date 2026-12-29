import { skills } from "@/content/skills";

export function SkillMatrix() {
  return (
    <dl className="grid gap-x-14 border-b md:grid-cols-2">
      {skills.map((group) => (
        <div
          key={group.title}
          className="grid gap-x-6 gap-y-1.5 border-t py-5 sm:grid-cols-[11rem_1fr]"
        >
          <dt className="font-semibold">{group.title}</dt>
          <dd className="text-muted-foreground">{group.items.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}
