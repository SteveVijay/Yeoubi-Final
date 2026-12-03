import {
  HOW_TO_MEASURE,
  NECKLACE_LENGTH_CHART,
  RING_SIZE_CHART,
  SCARF_SIZE_CHART,
  SIZE_HELP_NOTE,
  WAIST_CHAIN_SIZE_CHART,
  type LengthGuideRow,
  type RingSizeRow,
  type ScarfSizeRow,
  type SizeRow,
} from "@/data/size-chart";

export function SizeChartTable({ rows, unit = "inches" }: { rows: SizeRow[]; unit?: string }) {
  const hasShoulder = rows.some((r) => r.shoulder !== undefined);
  const hasSleeve = rows.some((r) => r.sleeve !== undefined);
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[420px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="py-3 pr-4 text-left label">Size</th>
            <th className="py-3 pr-4 text-left label">Chest ({unit})</th>
            <th className="py-3 pr-4 text-left label">Length ({unit})</th>
            {hasShoulder && <th className="py-3 pr-4 text-left label">Shoulder ({unit})</th>}
            {hasSleeve && <th className="py-3 pr-4 text-left label">Sleeve ({unit})</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.size} className="border-b border-border/60">
              <td className="py-3 pr-4 font-mono font-medium">{r.size}</td>
              <td className="py-3 pr-4 font-mono">{r.chest}</td>
              <td className="py-3 pr-4 font-mono">{r.length}</td>
              {hasShoulder && <td className="py-3 pr-4 font-mono">{r.shoulder ?? "—"}</td>}
              {hasSleeve && <td className="py-3 pr-4 font-mono">{r.sleeve ?? "—"}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ScarfSizeChartTable({ rows = SCARF_SIZE_CHART }: { rows?: ScarfSizeRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[420px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="py-3 pr-4 text-left label">Size</th>
            <th className="py-3 pr-4 text-left label">Metric</th>
            <th className="py-3 pr-4 text-left label">Imperial</th>
            <th className="py-3 pr-4 text-left label">Best For</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.size} className="border-b border-border/60">
              <td className="py-3 pr-4 font-mono font-medium text-foreground">{r.size}</td>
              <td className="py-3 pr-4 font-mono text-muted-foreground">{r.dimensionsCm}</td>
              <td className="py-3 pr-4 font-mono text-muted-foreground">{r.dimensionsInches}</td>
              <td className="py-3 pr-4 text-xs text-muted-foreground">{r.recommendedUse}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RingSizeChartTable({ rows = RING_SIZE_CHART }: { rows?: RingSizeRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[360px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="py-3 pr-4 text-left label">India Size</th>
            <th className="py-3 pr-4 text-left label">US Size</th>
            <th className="py-3 pr-4 text-left label">Inside Diameter (mm)</th>
            <th className="py-3 pr-4 text-left label">Circumference (mm)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.indiaSize} className="border-b border-border/60">
              <td className="py-3 pr-4 font-mono font-medium text-accent">Size {r.indiaSize}</td>
              <td className="py-3 pr-4 font-mono text-muted-foreground">{r.usSize}</td>
              <td className="py-3 pr-4 font-mono text-foreground">{r.diameterMm} mm</td>
              <td className="py-3 pr-4 font-mono text-muted-foreground">{r.circumferenceMm} mm</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function WaistChainSizeChartTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[360px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="py-3 pr-4 text-left label">Size Option</th>
            <th className="py-3 pr-4 text-left label">Inches</th>
            <th className="py-3 pr-4 text-left label">Centimetres</th>
            <th className="py-3 pr-4 text-left label">Fit Details</th>
          </tr>
        </thead>
        <tbody>
          {WAIST_CHAIN_SIZE_CHART.map((r) => (
            <tr key={r.size} className="border-b border-border/60">
              <td className="py-3 pr-4 font-mono font-medium text-foreground">{r.size}</td>
              <td className="py-3 pr-4 font-mono text-muted-foreground">{r.rangeInches}</td>
              <td className="py-3 pr-4 font-mono text-muted-foreground">{r.rangeCm}</td>
              <td className="py-3 pr-4 text-xs text-muted-foreground">{r.fit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function NecklaceLengthTable({ rows = NECKLACE_LENGTH_CHART }: { rows?: LengthGuideRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[360px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="py-3 pr-4 text-left label">Length</th>
            <th className="py-3 pr-4 text-left label">Metric</th>
            <th className="py-3 pr-4 text-left label">Placement on Body</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.length} className="border-b border-border/60">
              <td className="py-3 pr-4 font-mono font-medium text-foreground">{r.length}</td>
              <td className="py-3 pr-4 font-mono text-muted-foreground">{r.cm} cm</td>
              <td className="py-3 pr-4 text-xs text-muted-foreground">{r.placement}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function HowToMeasure() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {HOW_TO_MEASURE.map((step) => (
        <div key={step.title} className="p-4 rounded-lg bg-surface/50 border border-border/60">
          <p className="label mb-2 text-accent">{step.title}</p>
          <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">{step.body}</p>
        </div>
      ))}
    </div>
  );
}

export function SizeHelpNote() {
  return <p className="text-sm leading-relaxed text-muted-foreground">{SIZE_HELP_NOTE}</p>;
}
