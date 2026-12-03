import { Link } from "@tanstack/react-router";
import { Heart, Trash2 } from "lucide-react";
import { useWishlist } from "@/lib/wishlist-context";
import { pieces } from "@/data/pieces";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export function WishlistDrawer() {
  const { wishlist, toggleWishlist, wishlistOpen, setWishlistOpen } = useWishlist();

  const savedPieces = pieces.filter((p) => wishlist.includes(p.slug));

  return (
    <Sheet open={wishlistOpen} onOpenChange={setWishlistOpen}>
      <SheetContent className="flex flex-col bg-surface border-border p-6 w-full h-full max-h-[100dvh] sm:max-w-md pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <SheetHeader className="border-b border-border pb-4">
          <SheetTitle className="text-display text-2xl flex items-center gap-2">
            <Heart className="h-5 w-5 fill-accent text-accent" />
            Wishlist ({savedPieces.length})
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-4 space-y-4">
          {savedPieces.length === 0 ? (
            <div className="py-20 text-center text-muted-foreground">
              <p className="font-mono text-xs uppercase tracking-widest text-accent mb-2">Saved Pieces</p>
              <p className="text-sm">Your wishlist is currently empty.</p>
              <p className="text-xs text-muted-foreground/70 mt-1">Tap the heart on any piece to save it for later.</p>
            </div>
          ) : (
            savedPieces.map((p) => (
              <div
                key={p.slug}
                className="flex items-center justify-between gap-4 p-3 rounded-lg border border-border/60 bg-background/60"
              >
                <Link
                  to="/product/$slug"
                  params={{ slug: p.slug }}
                  onClick={() => setWishlistOpen(false)}
                  className="flex items-center gap-3 overflow-hidden flex-1 group"
                >
                  <div className="h-16 w-14 rounded bg-background shrink-0 overflow-hidden flex items-center justify-center">
                    <img src={p.img} alt={p.name} className="h-full w-full object-contain p-1" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="font-mono text-[10px] text-muted-foreground">{p.code}</p>
                    <p className="text-sm font-medium text-foreground truncate group-hover:text-accent transition">
                      {p.name}
                    </p>
                    <p className="font-mono text-xs text-accent mt-0.5">{p.price}</p>
                  </div>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => toggleWishlist(p.slug)}
                  className="text-muted-foreground hover:text-red-400 shrink-0"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
