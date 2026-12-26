import type {
  ArchitectureComponent,
  ArchitectureFlowEdge,
} from "@/data/portfolio";

interface ArchitectureDiagramProps {
  components: ArchitectureComponent[];
  dataFlow: ArchitectureFlowEdge[];
}

export function ArchitectureDiagram({
  components,
  dataFlow,
}: ArchitectureDiagramProps) {
  if (components.length === 0) {
    return null;
  }

  const nameById = new Map(components.map((item) => [item.id, item.name]));

  return (
    <div className="space-y-6">
      {/* Component nodes */}
      <div
        role="img"
        aria-label={`Architecture diagram with components: ${components
          .map((item) => item.name)
          .join(", ")}`}
        className="rounded-[2px] border border-rule bg-navy p-4 sm:p-5"
      >
        <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
          System Flow
        </p>

        <ol className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-stretch sm:gap-2">
          {components.map((component, index) => (
            <li
              key={component.id}
              className="flex min-w-0 flex-1 flex-col gap-2 sm:min-w-[140px] sm:flex-row sm:items-center"
            >
              <div className="min-w-0 flex-1 rounded-[2px] border border-rule bg-charcoal px-3.5 py-3">
                <p className="font-mono text-[10px] tracking-[0.12em] text-gold uppercase">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-1 break-words font-display text-sm font-medium text-primary">
                  {component.name}
                </p>
              </div>

              {index < components.length - 1 && (
                <span
                  aria-hidden="true"
                  className="self-center font-mono text-xs text-muted"
                >
                  <span className="sm:hidden">v</span>
                  <span className="hidden sm:inline">-&gt;</span>
                </span>
              )}
            </li>
          ))}
        </ol>

        {dataFlow.length > 0 && (
          <div className="mt-5 border-t border-rule pt-4">
            <p className="font-mono text-[10px] font-medium tracking-[0.12em] text-muted uppercase">
              Data Flow
            </p>
            <ul className="mt-2.5 space-y-2">
              {dataFlow.map((edge, idx) => (
                <li
                  key={`${edge.from}-${edge.to}-${idx}`}
                  className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs leading-relaxed text-primary"
                >
                  <span className="font-medium">
                    {nameById.get(edge.from) ?? edge.from}
                  </span>
                  <span aria-hidden="true" className="font-mono text-muted">
                    -&gt;
                  </span>
                  <span className="font-medium">
                    {nameById.get(edge.to) ?? edge.to}
                  </span>
                  {edge.label && (
                    <span className="font-mono text-[11px] text-muted">
                      ({edge.label})
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Component rationale */}
      {components.some((item) => Boolean(item.role)) && (
        <dl className="divide-y divide-rule border-y border-rule">
          {components.map((component) =>
            component.role ? (
              <div
                key={component.id}
                className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] sm:gap-6"
              >
                <dt className="break-words text-sm font-medium text-primary">
                  {component.name}
                </dt>
                <dd className="text-sm leading-[1.6] text-muted">
                  {component.role}
                </dd>
              </div>
            ) : null
          )}
        </dl>
      )}
    </div>
  );
}
