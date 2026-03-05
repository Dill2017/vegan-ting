import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Leaf } from "lucide-react";
import type { FoodItemOut, SourceOut } from "@/lib/api";
import { listFoods, listSources } from "@/lib/api";
import { HeroSection } from "@/components/food/hero-section";
import { ComparisonSection } from "@/components/food/comparison-section";
import { FactsSection } from "@/components/food/facts-section";
import { SourcesSection } from "@/components/food/sources-section";
import { Footer } from "@/components/food/footer";
import { ModeToggle } from "@/components/apx/mode-toggle";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [foods, setFoods] = useState<FoodItemOut[]>([]);
  const [sources, setSources] = useState<SourceOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([listFoods(), listSources()])
      .then(([foodsRes, sourcesRes]) => {
        setFoods(foodsRes.data.items);
        setSources(sourcesRes.data.sources);
      })
      .catch((err) => {
        setError(err.message || "Failed to load data");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Leaf className="h-12 w-12 text-primary animate-spin" />
          <p className="text-muted-foreground">Loading food data&hellip;</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <p className="text-destructive font-medium">
            Something went wrong: {error}
          </p>
          <p className="text-sm text-muted-foreground">
            Make sure the backend server is running.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Floating nav */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-6xl mx-auto h-14 flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-primary" />
            <span className="font-bold text-lg">vegan-ting</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <a
              href="#compare"
              className="hover:text-foreground transition-colors"
            >
              Compare
            </a>
            <a
              href="#facts"
              className="hover:text-foreground transition-colors"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("facts")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Facts
            </a>
            <a
              href="#sources"
              className="hover:text-foreground transition-colors"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("sources")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Sources
            </a>
          </nav>
          <ModeToggle />
        </div>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-14" />

      <HeroSection />
      <ComparisonSection foods={foods} />
      <FactsSection />
      <SourcesSection sources={sources} />
      <Footer />
    </div>
  );
}
