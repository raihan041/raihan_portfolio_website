"use client";

import {
  Background,
  Handle,
  MarkerType,
  Panel,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
  type FitViewOptions,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/style.css";
import {
  Cloud,
  Cog,
  Database,
  Expand,
  Maximize,
  Minus,
  Monitor,
  Plus,
  Server,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { ArchitectureDesign, DiagramNode, NodeKind } from "@/types/content";

const kinds: Record<NodeKind, { label: string; Icon: LucideIcon; color: string }> = {
  client: { label: "Client", Icon: Monitor, color: "text-foreground" },
  service: { label: "Service", Icon: Server, color: "text-primary-text" },
  data: { label: "Data store", Icon: Database, color: "text-accent-text" },
  worker: { label: "Background worker", Icon: Cog, color: "text-primary-text" },
  external: { label: "External service", Icon: Cloud, color: "text-muted-foreground" },
  security: { label: "Security control", Icon: ShieldCheck, color: "text-accent-text" },
};

const NODE_WIDTH = 184;
/** Narrower when the flow runs downwards, so three columns stay legible on a phone. */
const NODE_WIDTH_VERTICAL = 138;
const NODE_HEIGHT = 60;

interface Selection {
  selected: string;
  select: (id: string) => void;
  vertical: boolean;
}
const SelectionContext = createContext<Selection | null>(null);

type FlowNode = Node<{ node: DiagramNode }, "part">;

function PartNode({ data: { node } }: NodeProps<FlowNode>) {
  const context = useContext(SelectionContext)!;
  const { Icon, color, label } = kinds[node.kind];
  const active = context.selected === node.id;
  return (
    <>
      <Handle
        id="in"
        type="target"
        position={context.vertical ? Position.Top : Position.Left}
        className="invisible"
      />
      <Handle
        id="side-in"
        type="target"
        position={context.vertical ? Position.Left : Position.Top}
        className="invisible"
      />
      <button
        type="button"
        aria-pressed={active}
        aria-label={`${node.label}, ${label}`}
        onClick={() => context.select(node.id)}
        style={{ width: context.vertical ? NODE_WIDTH_VERTICAL : NODE_WIDTH, height: NODE_HEIGHT }}
        className={cn(
          "nopan pointer-events-auto flex items-center gap-3 rounded-lg border bg-background px-3.5 text-left text-[0.9375rem] leading-tight font-medium transition-colors hover:border-border-strong",
          context.vertical && "gap-2 px-2.5",
          active && "border-primary ring-2 ring-primary hover:border-primary",
        )}
      >
        <Icon aria-hidden="true" className={cn("size-5 shrink-0", color)} />
        {node.label}
      </button>
      <Handle
        id="out"
        type="source"
        position={context.vertical ? Position.Bottom : Position.Right}
        className="invisible"
      />
      <Handle
        id="side-out"
        type="source"
        position={context.vertical ? Position.Right : Position.Bottom}
        className="invisible"
      />
    </>
  );
}

const nodeTypes = { part: PartNode };

const fitViewOptions: FitViewOptions<FlowNode> = {
  padding: { top: "64px", x: "16px", bottom: "16px" },
  maxZoom: 1.1,
};

/** Keeps the whole diagram in view when its container changes size, e.g. on rotation. */
function RefitOnResize() {
  const { fitView } = useReactFlow<FlowNode>();
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const canvas = marker.current?.closest(".react-flow");
    if (!canvas) return;
    const observer = new ResizeObserver(() => {
      requestAnimationFrame(() => fitView(fitViewOptions));
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [fitView]);
  return <span ref={marker} hidden />;
}

function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
  );
}

function Controls({ onExpand }: { onExpand?: () => void }) {
  const flow = useReactFlow<FlowNode>();
  const buttons = [
    { label: "Zoom in", Icon: Plus, run: () => flow.zoomIn() },
    { label: "Zoom out", Icon: Minus, run: () => flow.zoomOut() },
    { label: "Fit to view", Icon: Maximize, run: () => flow.fitView(fitViewOptions) },
    ...(onExpand ? [{ label: "Open fullscreen", Icon: Expand, run: onExpand }] : []),
  ];
  return (
    <Panel position="top-right" className="flex rounded-lg border bg-surface">
      {buttons.map(({ label, Icon, run }) => (
        <Button
          key={label}
          variant="ghost"
          size="icon"
          aria-label={label}
          title={label}
          onClick={run}
        >
          <Icon aria-hidden="true" />
        </Button>
      ))}
    </Panel>
  );
}

function Canvas({
  design,
  selected,
  select,
  onExpand,
}: {
  design: ArchitectureDesign;
  selected: string;
  select: (id: string) => void;
  onExpand?: () => void;
}) {
  const vertical = useMediaQuery("(max-width: 1023px)");
  const fullscreen = !onExpand;

  const nodes = useMemo<FlowNode[]>(
    () =>
      design.nodes.map((node) => ({
        id: node.id,
        type: "part",
        data: { node },
        position: vertical
          ? { x: node.row * (NODE_WIDTH_VERTICAL + 12), y: node.col * (NODE_HEIGHT + 64) }
          : { x: node.col * (NODE_WIDTH + 88), y: node.row * (NODE_HEIGHT + 64) },
      })),
    [design, vertical],
  );

  const edges = useMemo<Edge[]>(
    () =>
      design.edges.map((edge) => {
        const active = edge.from === selected || edge.to === selected;
        const col = (id: string) => design.nodes.find((node) => node.id === id)?.col;
        // Neighbours in one column connect through their facing sides.
        const sameColumn = col(edge.from) === col(edge.to);
        const color = active ? "var(--primary)" : "var(--border-strong)";
        return {
          id: `${edge.from}-${edge.to}`,
          source: edge.from,
          target: edge.to,
          sourceHandle: sameColumn ? "side-out" : "out",
          targetHandle: sameColumn ? "side-in" : "in",
          label: edge.label,
          style: {
            stroke: color,
            strokeWidth: active ? 2 : 1.25,
            strokeDasharray: edge.dashed ? "5 5" : undefined,
          },
          labelStyle: { fill: "var(--foreground)", fontSize: 13 },
          labelBgStyle: { fill: "var(--surface)" },
          markerEnd: { type: MarkerType.ArrowClosed, color, width: 18, height: 18 },
        };
      }),
    [design, selected],
  );

  const context = useMemo(() => ({ selected, select, vertical }), [selected, select, vertical]);
  const part = design.nodes.find((node) => node.id === selected)!;

  return (
    <div className="flex size-full flex-col">
      <div className="relative min-h-0 flex-1">
        <SelectionContext value={context}>
          <ReactFlowProvider>
            <ReactFlow
              key={vertical ? "vertical" : "horizontal"}
              // An inline diagram must not trap a finger that is scrolling the page.
              className={cn("bg-transparent!", !fullscreen && "[&_.react-flow__pane]:touch-pan-y!")}
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              fitView
              fitViewOptions={fitViewOptions}
              minZoom={0.3}
              maxZoom={2}
              nodesDraggable={false}
              nodesConnectable={false}
              nodesFocusable={false}
              edgesFocusable={false}
              elementsSelectable={false}
              panOnDrag={fullscreen || !vertical}
              zoomOnScroll={fullscreen}
              zoomOnDoubleClick={fullscreen}
              preventScrolling={fullscreen}
              aria-label={`${design.title} diagram`}
            >
              <Background gap={24} color="var(--border)" bgColor="transparent" />
              <RefitOnResize />
              <Controls onExpand={onExpand} />
            </ReactFlow>
          </ReactFlowProvider>
        </SelectionContext>
      </div>
      <div aria-live="polite" className="min-h-28 shrink-0 border-t px-5 py-4 sm:min-h-24">
        <p className="font-medium">
          {part.label}{" "}
          <span className="font-normal text-muted-foreground">{kinds[part.kind].label}</span>
        </p>
        <p className="mt-1 max-w-3xl text-[0.9375rem] text-muted-foreground">{part.description}</p>
      </div>
    </div>
  );
}

export default function DiagramCanvas({ design }: { design: ArchitectureDesign }) {
  const [selected, setSelected] = useState(design.nodes[0]!.id);
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <Canvas
        design={design}
        selected={selected}
        select={setSelected}
        onExpand={() => setExpanded(true)}
      />
      <Dialog open={expanded} onOpenChange={setExpanded}>
        <DialogContent className="inset-0 flex flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between border-b pr-3 pl-5">
            <DialogTitle className="truncate font-semibold">{design.title}</DialogTitle>
            <DialogDescription className="sr-only">
              Drag to move, pinch or scroll to zoom, and select a part to read about it.
            </DialogDescription>
            <DialogCloseButton label="Close fullscreen" />
          </div>
          <div className="min-h-0 flex-1">
            <Canvas design={design} selected={selected} select={setSelected} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
