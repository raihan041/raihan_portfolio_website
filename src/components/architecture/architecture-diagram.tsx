import { Tag } from "@/components/ui/tag";
import type { ArchitectureDesign } from "@/types/content";
import { DiagramLoader } from "./diagram-loader";

const basisLabel: Record<ArchitectureDesign["basis"], string> = {
  actual: "Actual project architecture",
  illustrative: "Illustrative design",
  proposed: "Proposed design",
};

export function BasisTag({ basis }: { basis: ArchitectureDesign["basis"] }) {
  return (
    <Tag className={basis === "actual" ? "text-accent-text" : undefined}>{basisLabel[basis]}</Tag>
  );
}

/** The interactive diagram, plus the same content as text for screen readers and no-script use. */
export function ArchitectureDiagram({ design }: { design: ArchitectureDesign }) {
  const label = (id: string) => design.nodes.find((node) => node.id === id)?.label ?? id;
  return (
    <div>
      <DiagramLoader design={design} />
      <details className="mt-3 rounded-lg border bg-surface">
        <summary className="flex min-h-11 cursor-pointer items-center px-4 text-[0.9375rem] font-medium">
          Read this diagram as text
        </summary>
        <dl className="grid gap-x-8 gap-y-4 border-t p-4 sm:grid-cols-2">
          {design.nodes.map((node) => {
            const targets = design.edges.filter((edge) => edge.from === node.id);
            return (
              <div key={node.id}>
                <dt className="font-medium">{node.label}</dt>
                <dd className="text-[0.9375rem] text-muted-foreground">
                  {node.description}
                  {targets.length > 0 && (
                    <> Connects to {targets.map((edge) => label(edge.to)).join(", ")}.</>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </details>
    </div>
  );
}
