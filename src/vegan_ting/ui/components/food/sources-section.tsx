import type { SourceOut } from "@/lib/api";
import { BookOpen, ExternalLink } from "lucide-react";

interface SourcesSectionProps {
  sources: SourceOut[];
}

export function SourcesSection({ sources }: SourcesSectionProps) {
  return (
    <section id="sources" className="py-20 px-4">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold">Sources</h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            All data is drawn from peer-reviewed research and reports by leading
            UK institutions. We believe in transparency and evidence-based
            information.
          </p>
        </div>

        <div className="space-y-4">
          {sources.map((source) => (
            <div
              key={source.id}
              className="bg-card border rounded-xl p-5 space-y-2 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-semibold text-sm">{source.title}</h3>
                  <p className="text-xs text-muted-foreground">
                    {source.author} ({source.year})
                  </p>
                </div>
                {source.url && (
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 transition-colors shrink-0"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
              <p className="text-xs text-muted-foreground/80 leading-relaxed">
                {source.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center text-xs text-muted-foreground/60 space-y-1 pt-4">
          <p>
            Environmental impact figures are estimates based on UK averages and
            life cycle assessments.
          </p>
          <p>
            Actual values vary by production method, origin, season and supply
            chain.
          </p>
        </div>
      </div>
    </section>
  );
}
