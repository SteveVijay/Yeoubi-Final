import { Link } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SHOW_ACCESSORIES } from "@/config/site";
import { pieces, type Piece } from "@/data/pieces";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) {
      setQuery("");
    }
  }, [open]);

  const cleanQuery = query.trim().toLowerCase();
  const results: Piece[] = cleanQuery
    ? pieces.filter((p) => {
        return (
          p.name.toLowerCase().includes(cleanQuery) ||
          p.code.toLowerCase().includes(cleanQuery) ||
          p.category.toLowerCase().includes(cleanQuery) ||
          (p.subCategory && p.subCategory.toLowerCase().includes(cleanQuery)) ||
          p.description.toLowerCase().includes(cleanQuery) ||
          (p.tags && p.tags.some((t) => t.toLowerCase().includes(cleanQuery)))
        );
      })
    : [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-2xl top-6 translate-y-0 sm:top-[50%] sm:-translate-y-1/2 bg-surface/95 border-border backdrop-blur-xl p-0 overflow-hidden shadow-2xl">
        <DialogTitle className="sr-only">Search Yeoubi pieces</DialogTitle>
        <div className="flex items-center border-b border-border/80 px-4 py-3 pr-10">
          <Search className="h-5 w-5 text-muted-foreground shrink-0 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tees, scarves, ear cuffs, rings..."
            className="w-full bg-transparent text-foreground placeholder:text-muted-foreground/60 focus:outline-none font-mono text-base sm:text-sm"
            autoFocus
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-muted-foreground hover:text-foreground p-1"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4">
          {!cleanQuery ? (
            <div className="py-8 text-center text-muted-foreground">
              <p className="font-mono text-xs uppercase tracking-widest text-accent mb-2">Instant Search</p>
              <p className="text-sm">
                {SHOW_ACCESSORIES
                  ? "Type any piece code (N°01–N°19), eyewear, chain, tee, or scarf name."
                  : "Type any piece code (N°01–N°11), fabric, tee, or scarf name."}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {(SHOW_ACCESSORIES
                  ? ["Metal Juliet", "Serpent Chain", "Cooling Glasses", "Chains", "Tees", "Scarves"]
                  : ["Tees", "Scarves", "Drop 01", "Drop 02", "Satin", "240 GSM"]
                ).map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQuery(tag)}
                    className="label text-[10px] px-2.5 py-1 rounded bg-background border border-border/60 hover:text-foreground transition"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center text-muted-foreground">
              <p className="text-sm">No pieces found matching &ldquo;{query}&rdquo;.</p>
              <p className="font-mono text-xs text-muted-foreground/70 mt-1">Try searching for &quot;ring&quot;, &quot;chain&quot;, or &quot;tee&quot;</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {results.map((p) => (
                <Link
                  key={p.slug}
                  to="/product/$slug"
                  params={{ slug: p.slug }}
                  onClick={() => onOpenChange(false)}
                  className="group flex items-center gap-3 p-2.5 rounded-lg border border-border/40 hover:border-border hover:bg-background/80 transition"
                >
                  <div className="h-14 w-12 rounded bg-background flex items-center justify-center overflow-hidden shrink-0">
                    <img src={p.img} alt={p.name} className="h-full w-full object-contain p-1" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-muted-foreground">{p.code}</span>
                      <span className="font-mono text-[9px] px-1.5 py-0.2 rounded bg-surface border border-border text-accent uppercase">
                        {p.category}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-foreground truncate group-hover:text-accent transition">
                      {p.name}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">{p.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
