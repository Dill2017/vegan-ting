import { cn } from "@/lib/utils";
import type { FoodItemOut } from "@/lib/api";

interface FoodGridProps {
  foods: FoodItemOut[];
  selectedIds: string[];
  onToggle: (food: FoodItemOut) => void;
  maxSelections?: number;
}

export function FoodGrid({
  foods,
  selectedIds,
  onToggle,
  maxSelections = 4,
}: FoodGridProps) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
      {foods.map((food) => {
        const isSelected = selectedIds.includes(food.id);
        const isDisabled = !isSelected && selectedIds.length >= maxSelections;

        return (
          <button
            key={food.id}
            onClick={() => !isDisabled && onToggle(food)}
            disabled={isDisabled}
            className={cn(
              "relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer",
              "hover:scale-105 active:scale-95",
              isSelected
                ? food.category === "animal"
                  ? "border-destructive/50 bg-destructive/5 shadow-md"
                  : "border-primary bg-primary/5 shadow-md"
                : "border-transparent bg-card hover:border-border",
              isDisabled && "opacity-40 cursor-not-allowed hover:scale-100",
            )}
          >
            <span className="text-3xl md:text-4xl">{food.emoji}</span>
            <span className="text-xs md:text-sm font-medium text-center leading-tight">
              {food.name}
            </span>
            {food.category === "animal" ? (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive/60" />
            ) : (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary/60" />
            )}
          </button>
        );
      })}
    </div>
  );
}
