import { cn } from "@/lib/utils";
import type { FoodImpactOut } from "@/lib/api";
import {
  Droplets,
  Cloud,
  TreePine,
  ShowerHead,
  Car,
  Plane,
  Smartphone,
} from "lucide-react";

interface ImpactCardProps {
  impact: FoodImpactOut;
  className?: string;
}

function formatNum(n: number): string {
  if (n >= 10000) return Math.round(n).toLocaleString("en-GB");
  if (n >= 100) return Math.round(n).toLocaleString("en-GB");
  if (n >= 10) return n.toFixed(1);
  if (n >= 1) return n.toFixed(1);
  if (n >= 0.01) return n.toFixed(2);
  return n.toFixed(3);
}

function pickLabel(n: number, singular: string, plural: string): string {
  return n === 1 ? singular : plural;
}

function AnalogyRow({
  icon: Icon,
  value,
  singular,
  plural,
  colorClass,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: number;
  singular: string;
  plural: string;
  colorClass: string;
}) {
  if (value < 0.001) return null;
  return (
    <div className="flex items-center gap-3">
      <Icon className={cn("h-5 w-5 shrink-0", colorClass)} />
      <span className="text-sm">
        <span className="font-semibold text-foreground">
          {formatNum(value)}
        </span>{" "}
        <span className="text-muted-foreground">
          {pickLabel(value, singular, plural)}
        </span>
      </span>
    </div>
  );
}

export function ImpactCard({ impact, className }: ImpactCardProps) {
  const { food, quantity_kg, analogies } = impact;
  const servingKg = food.serving_grams / 1000;
  const isServing = Math.abs(quantity_kg - servingKg) < 0.001;

  return (
    <div
      className={cn(
        "rounded-2xl border bg-card p-6 space-y-5 shadow-sm",
        food.category === "animal"
          ? "border-destructive/20"
          : "border-primary/20",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <span className="text-4xl">{food.emoji}</span>
        <div>
          <h3 className="font-bold text-lg">{food.name}</h3>
          <p className="text-xs text-muted-foreground">
            {isServing
              ? `${food.serving_grams}g serving`
              : `${quantity_kg >= 1 ? quantity_kg + " kg" : Math.round(quantity_kg * 1000) + "g"}`}
          </p>
        </div>
        <span
          className={cn(
            "ml-auto text-xs font-medium px-2.5 py-1 rounded-full",
            food.category === "animal"
              ? "bg-destructive/10 text-destructive"
              : "bg-primary/10 text-primary",
          )}
        >
          {food.category === "animal" ? "Animal" : "Plant"}
        </span>
      </div>

      {/* Water */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <Droplets className="h-4 w-4 text-blue-500" />
          <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
            Water &mdash; {formatNum(analogies.water.total_litres)} litres
          </span>
        </div>
        <div className="pl-6 space-y-1.5">
          <AnalogyRow
            icon={ShowerHead}
            value={analogies.water.showers}
            singular="shower"
            plural="showers"
            colorClass="text-blue-400"
          />
        </div>
      </div>

      {/* CO2 */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <Cloud className="h-4 w-4 text-orange-500" />
          <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">
            CO&#x2082; &mdash; {formatNum(analogies.co2.total_kg)} kg
          </span>
        </div>
        <div className="pl-6 space-y-1.5">
          <AnalogyRow
            icon={Car}
            value={analogies.co2.car_miles}
            singular="mile driven"
            plural="miles driven"
            colorClass="text-orange-400"
          />
          {analogies.co2.flights_london_edinburgh >= 0.01 && (
            <AnalogyRow
              icon={Plane}
              value={analogies.co2.flights_london_edinburgh}
              singular="London\u2013Edinburgh flight"
              plural="London\u2013Edinburgh flights"
              colorClass="text-orange-400"
            />
          )}
          <AnalogyRow
            icon={Smartphone}
            value={analogies.co2.smartphone_charges}
            singular="smartphone charge"
            plural="smartphone charges"
            colorClass="text-orange-400"
          />
        </div>
      </div>

      {/* Land */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <TreePine className="h-4 w-4 text-emerald-500" />
          <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            Land &mdash; {formatNum(analogies.land.total_m2)} m&sup2;
          </span>
        </div>
        <div className="pl-6 space-y-1.5">
          <AnalogyRow
            icon={LandIcon}
            value={analogies.land.tennis_courts}
            singular="tennis court"
            plural="tennis courts"
            colorClass="text-emerald-400"
          />
        </div>
      </div>
    </div>
  );
}

function LandIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <line x1="12" y1="4" x2="12" y2="20" />
      <line x1="2" y1="12" x2="22" y2="12" />
    </svg>
  );
}
