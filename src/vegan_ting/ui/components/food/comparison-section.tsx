import { useState, useEffect, useCallback, useMemo } from "react";
import { Droplets, Cloud, TreePine, Leaf, Scale } from "lucide-react";
import type { FoodItemOut, FoodImpactOut } from "@/lib/api";
import { compareFoods } from "@/lib/api";
import { FoodGrid } from "./food-grid";
import { ImpactCard } from "./impact-card";
import { ComparisonBar } from "./comparison-bar";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ComparisonSectionProps {
  foods: FoodItemOut[];
}

const SUGGESTED_SWAPS: Record<string, string> = {
  beef: "lentils",
  lamb: "chickpeas",
  pork: "tofu",
  chicken: "tofu",
  cheese: "nuts_mixed",
  butter: "oat_milk",
  eggs: "tofu",
  milk: "oat_milk",
  chocolate: "bananas",
};

export function ComparisonSection({ foods }: ComparisonSectionProps) {
  const [animalSelection, setAnimalSelection] = useState<FoodItemOut | null>(
    null,
  );
  const [plantSelection, setPlantSelection] = useState<FoodItemOut | null>(
    null,
  );
  const [impacts, setImpacts] = useState<FoodImpactOut[] | null>(null);
  const [loading, setLoading] = useState(false);

  const animalFoods = useMemo(
    () => foods.filter((f) => f.category === "animal"),
    [foods],
  );
  const plantFoods = useMemo(
    () => foods.filter((f) => f.category === "plant"),
    [foods],
  );

  const handleAnimalToggle = useCallback(
    (food: FoodItemOut) => {
      if (animalSelection?.id === food.id) {
        setAnimalSelection(null);
        setImpacts(null);
      } else {
        setAnimalSelection(food);
        const suggested = SUGGESTED_SWAPS[food.id];
        if (suggested && !plantSelection) {
          const plant = foods.find((f) => f.id === suggested);
          if (plant) setPlantSelection(plant);
        }
      }
    },
    [animalSelection, plantSelection, foods],
  );

  const handlePlantToggle = useCallback(
    (food: FoodItemOut) => {
      if (plantSelection?.id === food.id) {
        setPlantSelection(null);
        setImpacts(null);
      } else {
        setPlantSelection(food);
      }
    },
    [plantSelection],
  );

  useEffect(() => {
    if (!animalSelection || !plantSelection) {
      setImpacts(null);
      return;
    }

    let cancelled = false;
    setLoading(true);

    const animalServingKg = animalSelection.serving_grams / 1000;
    const plantServingKg = plantSelection.serving_grams / 1000;

    compareFoods({
      items: [
        { food_id: animalSelection.id, quantity_kg: animalServingKg },
        { food_id: plantSelection.id, quantity_kg: plantServingKg },
      ],
    })
      .then((result) => {
        if (!cancelled) setImpacts(result.data.items);
      })
      .catch(() => {
        if (!cancelled) setImpacts(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [animalSelection, plantSelection]);

  const handleSwapPreset = useCallback(
    (animalId: string, plantId: string) => {
      const animal = foods.find((f) => f.id === animalId);
      const plant = foods.find((f) => f.id === plantId);
      if (animal) setAnimalSelection(animal);
      if (plant) setPlantSelection(plant);
    },
    [foods],
  );

  const animalImpact = impacts?.[0];
  const plantImpact = impacts?.[1];

  return (
    <section id="compare" className="py-20 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Scale className="h-6 w-6 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold">
              Compare the impact
            </h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pick an animal product and a plant-based alternative to see the
            environmental difference per typical serving.
          </p>
        </div>

        {/* Quick swap presets */}
        <div className="flex flex-wrap justify-center gap-2">
          {(
            [
              ["beef", "lentils", "Beef vs Lentils"],
              ["chicken", "tofu", "Chicken vs Tofu"],
              ["milk", "oat_milk", "Milk vs Oat Milk"],
              ["cheese", "nuts_mixed", "Cheese vs Nuts"],
              ["lamb", "chickpeas", "Lamb vs Chickpeas"],
            ] as const
          ).map(([a, p, label]) => (
            <Button
              key={`${a}-${p}`}
              variant={
                animalSelection?.id === a && plantSelection?.id === p
                  ? "default"
                  : "outline"
              }
              size="sm"
              onClick={() => handleSwapPreset(a, p)}
              className="rounded-full"
            >
              {label}
            </Button>
          ))}
        </div>

        {/* Selection grids */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-destructive uppercase tracking-wide flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-destructive/60" />
              Animal product
            </h3>
            <FoodGrid
              foods={animalFoods}
              selectedIds={animalSelection ? [animalSelection.id] : []}
              onToggle={handleAnimalToggle}
              maxSelections={1}
            />
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-primary uppercase tracking-wide flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-primary/60" />
              Plant-based swap
            </h3>
            <FoodGrid
              foods={plantFoods}
              selectedIds={plantSelection ? [plantSelection.id] : []}
              onToggle={handlePlantToggle}
              maxSelections={1}
            />
          </div>
        </div>

        {/* Results */}
        {loading && (
          <div className="flex justify-center py-12">
            <Leaf className="h-8 w-8 text-primary animate-spin" />
          </div>
        )}

        {animalImpact && plantImpact && !loading && (
          <div className="space-y-10 animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
            {/* Summary banner */}
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 md:p-8 text-center space-y-3">
              <p className="text-lg md:text-xl font-semibold">
                Swapping{" "}
                <span className="text-destructive">
                  {animalImpact.food.emoji} {animalImpact.food.name}
                </span>{" "}
                for{" "}
                <span className="text-primary">
                  {plantImpact.food.emoji} {plantImpact.food.name}
                </span>{" "}
                saves:
              </p>
              <div className="flex flex-wrap justify-center gap-6 text-sm">
                <SavingStat
                  icon={<Droplets className="h-4 w-4 text-blue-500" />}
                  saved={
                    animalImpact.analogies.water.total_litres -
                    plantImpact.analogies.water.total_litres
                  }
                  unit="litres of water"
                  positive={
                    animalImpact.analogies.water.total_litres >
                    plantImpact.analogies.water.total_litres
                  }
                />
                <SavingStat
                  icon={<Cloud className="h-4 w-4 text-orange-500" />}
                  saved={
                    animalImpact.analogies.co2.total_kg -
                    plantImpact.analogies.co2.total_kg
                  }
                  unit="kg CO₂"
                  positive={
                    animalImpact.analogies.co2.total_kg >
                    plantImpact.analogies.co2.total_kg
                  }
                />
                <SavingStat
                  icon={<TreePine className="h-4 w-4 text-emerald-500" />}
                  saved={
                    animalImpact.analogies.land.total_m2 -
                    plantImpact.analogies.land.total_m2
                  }
                  unit="m² of land"
                  positive={
                    animalImpact.analogies.land.total_m2 >
                    plantImpact.analogies.land.total_m2
                  }
                />
              </div>
            </div>

            {/* Comparison bars */}
            <div className="space-y-8">
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-3 bg-destructive/70 rounded" />
                  <span>
                    {animalImpact.food.emoji} {animalImpact.food.name} (
                    {animalImpact.food.serving_grams}g)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-3 bg-primary/70 rounded" />
                  <span>
                    {plantImpact.food.emoji} {plantImpact.food.name} (
                    {plantImpact.food.serving_grams}g)
                  </span>
                </div>
              </div>

              <ComparisonBar
                label="Water use"
                valueA={animalImpact.analogies.water.showers}
                valueB={plantImpact.analogies.water.showers}
                unit="showers"
                icon={<Droplets className="h-4 w-4 text-blue-500" />}
              />
              <ComparisonBar
                label="CO₂ emissions"
                valueA={animalImpact.analogies.co2.car_miles}
                valueB={plantImpact.analogies.co2.car_miles}
                unit="car miles"
                icon={<Cloud className="h-4 w-4 text-orange-500" />}
              />
              <ComparisonBar
                label="Land use"
                valueA={animalImpact.analogies.land.total_m2}
                valueB={plantImpact.analogies.land.total_m2}
                unit="m²"
                icon={<TreePine className="h-4 w-4 text-emerald-500" />}
              />
            </div>

            {/* Detailed cards side by side */}
            <div className="grid md:grid-cols-2 gap-6">
              <ImpactCard impact={animalImpact} />
              <ImpactCard impact={plantImpact} />
            </div>
          </div>
        )}

        {!animalSelection && !plantSelection && (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-lg">
              Select a food from each category above, or try a quick comparison
              above
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function SavingStat({
  icon,
  saved,
  unit,
  positive,
}: {
  icon: React.ReactNode;
  saved: number;
  unit: string;
  positive: boolean;
}) {
  const formatted =
    Math.abs(saved) >= 100
      ? Math.round(Math.abs(saved)).toLocaleString("en-GB")
      : Math.abs(saved).toFixed(1);

  return (
    <div className="flex items-center gap-1.5">
      {icon}
      <span
        className={cn(
          "font-bold",
          positive ? "text-primary" : "text-muted-foreground",
        )}
      >
        {positive ? "" : "+"}
        {formatted}
      </span>
      <span className="text-muted-foreground">{unit}</span>
    </div>
  );
}
