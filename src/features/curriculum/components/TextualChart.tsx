import { BarChart3 } from "lucide-react";
import type { ChartBlock } from "../types";

function BarChartBody({ chart }: { chart: ChartBlock }) {
  const maxVal = Math.max(1, ...chart.rows.map((r) => r.value ?? 0));
  return (
    <div className="space-y-3 p-4">
      {chart.rows.map((row, idx) => {
        const val = row.value ?? 0;
        const pct = Math.max(6, Math.round((val / maxVal) * 100));
        return (
          <div key={idx} className="space-y-1">
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <span className="font-semibold text-ink">{row.label}</span>
              <span className="font-mono font-bold text-link">
                {val}
                {chart.unit ? ` ${chart.unit}` : ""}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-tertiary">
              <div
                className="h-full rounded-full bg-gold transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            {row.note && <p className="text-xs text-ink-muted">{row.note}</p>}
          </div>
        );
      })}
    </div>
  );
}

function StepsChartBody({ chart }: { chart: ChartBlock }) {
  return (
    <ol className="space-y-2 p-4">
      {chart.rows.map((row, idx) => (
        <li
          key={idx}
          className="flex items-start gap-3 rounded border border-line bg-surface p-2.5 text-xs"
        >
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold font-bold text-white">
            {idx + 1}
          </span>
          <div>
            <p className="font-bold text-ink">{row.label}</p>
            {row.note && <p className="mt-0.5 text-ink-muted">{row.note}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

function MatrixChartBody({ chart }: { chart: ChartBlock }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-xs">
        {chart.headers && chart.headers.length > 0 && (
          <thead>
            <tr className="border-b border-line bg-surface-tertiary text-ink">
              {chart.headers.map((head, idx) => (
                <th key={idx} className="px-3 py-2 font-bold">
                  {head}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {chart.rows.map((row, rIdx) => (
            <tr key={rIdx} className="border-b border-line last:border-0 odd:bg-surface">
              {(row.cells ?? [row.label]).map((cell, cIdx) => (
                <td key={cIdx} className="px-3 py-2 text-ink-muted first:font-semibold first:text-ink">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TextualChart({ chart }: { chart: ChartBlock }) {
  return (
    <section className="rounded-lg border border-line bg-surface-secondary overflow-hidden">
      <div className="flex items-center gap-2 border-b border-line bg-surface-tertiary px-3 py-2 text-xs font-bold text-ink">
        <BarChart3 className="h-3.5 w-3.5 text-link" aria-hidden="true" />
        <span>{chart.title}</span>
      </div>
      {chart.chartType === "steps" ? (
        <StepsChartBody chart={chart} />
      ) : chart.chartType === "matrix" ? (
        <MatrixChartBody chart={chart} />
      ) : (
        <BarChartBody chart={chart} />
      )}
    </section>
  );
}
