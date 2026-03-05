import { cn } from "@/lib/utils";

interface ComparisonBarProps {
  label: string;
  valueA: number;
  valueB: number;
  unit: string;
  colorA?: string;
  colorB?: string;
  icon?: React.ReactNode;
}

function formatVal(n: number): string {
  if (n >= 1000) return Math.round(n).toLocaleString("en-GB");
  if (n >= 10) return n.toFixed(1);
  if (n >= 1) return n.toFixed(1);
  if (n >= 0.01) return n.toFixed(2);
  return n.toFixed(3);
}

export function ComparisonBar({
  label,
  valueA,
  valueB,
  unit,
  colorA = "bg-destructive/70",
  colorB = "bg-primary/70",
  icon,
}: ComparisonBarProps) {
  const max = Math.max(valueA, valueB, 0.001);
  const pctA = (valueA / max) * 100;
  const pctB = (valueB / max) * 100;

  const savings = valueA > 0 ? Math.round(((valueA - valueB) / valueA) * 100) : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-sm font-medium">{label}</span>
        </div>
        {savings > 0 && (
          <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
            {savings}% less
          </span>
        )}
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
            <div
              className={cn("h-full rounded-full transition-all duration-700 ease-out", colorA)}
              style={{ width: `${pctA}%` }}
            />
          </div>
          <span className="text-xs font-mono text-muted-foreground w-24 text-right shrink-0">
            {formatVal(valueA)} {unit}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
            <div
              className={cn("h-full rounded-full transition-all duration-700 ease-out", colorB)}
              style={{ width: `${pctB}%` }}
            />
          </div>
          <span className="text-xs font-mono text-muted-foreground w-24 text-right shrink-0">
            {formatVal(valueB)} {unit}
          </span>
        </div>
      </div>
    </div>
  );
}
