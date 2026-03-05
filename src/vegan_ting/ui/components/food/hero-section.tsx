import { Leaf, ArrowDown } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/20" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-chart-2/5 rounded-full blur-3xl" />
      </div>

      <div className="flex items-center gap-3 mb-6">
        <Leaf className="h-10 w-10 text-primary" strokeWidth={1.5} />
        <span className="text-sm font-medium text-primary uppercase tracking-widest">
          vegan-ting
        </span>
      </div>

      <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight max-w-4xl leading-[1.1]">
        The true cost of{" "}
        <span className="text-primary">your food</span>
      </h1>

      <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
        Every meal has a hidden environmental footprint. Discover how much water,
        CO&#x2082; and land goes into producing what you eat &mdash; and see why
        plant-based choices make a real difference.
      </p>

      <p className="mt-4 text-sm text-muted-foreground/70 max-w-lg">
        Based on UK data from Cranfield University, WWF, the Institution of
        Mechanical Engineers and DEFRA.
      </p>

      <button
        onClick={() =>
          document
            .getElementById("compare")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="mt-12 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
      >
        <span className="text-sm font-medium">Explore the impact</span>
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </button>
    </section>
  );
}
