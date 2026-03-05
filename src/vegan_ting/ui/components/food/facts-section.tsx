import { Droplets, Cloud, TreePine, TrendingDown } from "lucide-react";

const FACTS = [
  {
    icon: <Cloud className="h-8 w-8 text-orange-500" />,
    stat: "58%",
    description:
      "of direct UK food production emissions come from animal products, which provide just over 30% of our calorie intake.",
    source: "WWF/Cranfield, 2009",
  },
  {
    icon: <Droplets className="h-8 w-8 text-blue-500" />,
    stat: "15,415 L",
    description:
      "of water to produce just 1 kg of beef \u2014 that's over 237 showers. 1 kg of potatoes needs just 287 litres (4.4 showers).",
    source: "IME / The Guardian, 2013",
  },
  {
    icon: <TreePine className="h-8 w-8 text-emerald-500" />,
    stat: "70%",
    description:
      "of agricultural land worldwide is used for livestock \u2014 30% of the Earth's entire land surface.",
    source: "FAO / Steinfeld et al., 2006",
  },
  {
    icon: <TrendingDown className="h-8 w-8 text-primary" />,
    stat: "Up to 50%",
    description:
      "reduction in food chain emissions is achievable through dietary changes alone, particularly reducing meat and dairy consumption.",
    source: "WWF/Cranfield, 2009",
  },
];

export function FactsSection() {
  return (
    <section id="facts" className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            The numbers don&rsquo;t lie
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            UK research consistently shows that animal agriculture has an
            outsized environmental impact compared to plant-based food
            production.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {FACTS.map((fact, i) => (
            <div
              key={i}
              className="bg-card rounded-2xl border p-6 space-y-3 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                {fact.icon}
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-foreground">
                    {fact.stat}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {fact.description}
                  </p>
                  <p className="text-xs text-muted-foreground/60 italic">
                    Source: {fact.source}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
