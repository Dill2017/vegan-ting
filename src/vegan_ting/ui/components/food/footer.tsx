import { Leaf, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Leaf className="h-5 w-5 text-primary" />
          <span className="font-semibold text-foreground">vegan-ting</span>
        </div>

        <p className="text-center">
          Made with <Heart className="h-3.5 w-3.5 inline text-primary" /> for
          the planet. Every plant-based meal counts.
        </p>

        <p className="text-xs text-muted-foreground/60">
          Data sourced from UK research institutions
        </p>
      </div>
    </footer>
  );
}
