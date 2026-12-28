import { Link } from "@tanstack/react-router";
import { COPYRIGHT_YEAR, INSTAGRAM_HANDLE, SHOW_ACCESSORIES, STUDIO_EMAIL } from "@/config/site";
import { ACCESSORY_SUBCATEGORIES } from "@/config/drop";
import { pieces } from "@/data/pieces";

export function Footer() {
  const tees = pieces.filter((p) => p.category === "tees");
  const scarves = pieces.filter((p) => p.category === "scarves");
  const activeSubcategories = ACCESSORY_SUBCATEGORIES.filter((sub) =>
    pieces.some((p) => p.category === "accessories" && p.subCategory === sub.id)
  );

  return (
    <footer className="border-t border-border px-6 py-12 md:py-16 bg-background">
      <div className={`grid grid-cols-1 gap-10 sm:grid-cols-2 ${SHOW_ACCESSORIES ? "md:grid-cols-5" : "md:grid-cols-4"} md:gap-8`}>
        {/* Brand Col */}
        <div className="sm:col-span-2 md:col-span-1">
          <Link to="/" className="text-display text-5xl sm:text-6xl italic">
            yeoubi.
          </Link>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground leading-relaxed">
            {SHOW_ACCESSORIES
              ? "Independent streetwear clothing brand & accessories store from Kerala, India — 240 GSM tees, satin scarves, cooling glasses & chains."
              : "Independent streetwear clothing brand from Kerala, India — 240 GSM combed cotton tees & poly-woven satin scarves."}
          </p>
          <div className="mt-6 space-y-1 text-xs font-mono text-muted-foreground">
            <p>
              IG:{" "}
              <a
                href={`https://instagram.com/${INSTAGRAM_HANDLE}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground underline"
              >
                @{INSTAGRAM_HANDLE}
              </a>
            </p>
            <p>
              Mail:{" "}
              <a href={`mailto:${STUDIO_EMAIL}`} className="hover:text-foreground underline">
                {STUDIO_EMAIL}
              </a>
            </p>
          </div>
        </div>

        {/* Yeoubi Original Tees (Hidden on mobile to keep footer clean) */}
        <div className="hidden md:block">
          <p className="label mb-4 text-foreground">Yeoubi Original Tees</p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/tees" className="font-medium text-foreground hover:text-accent block">
                All Tees →
              </Link>
            </li>
            {tees.map((p) => (
              <li key={p.slug}>
                <Link
                  to="/product/$slug"
                  params={{ slug: p.slug }}
                  className="truncate block text-muted-foreground hover:text-foreground transition"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Scarves (Hidden on mobile to keep footer clean) */}
        <div className="hidden md:block">
          <p className="label mb-4 text-foreground">Scarves</p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/scarves" className="font-medium text-foreground hover:text-accent block">
                All Scarves →
              </Link>
            </li>
            {scarves.map((p) => (
              <li key={p.slug}>
                <Link
                  to="/product/$slug"
                  params={{ slug: p.slug }}
                  className="truncate block text-muted-foreground hover:text-foreground transition"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Accessories (Hidden on mobile and while SHOW_ACCESSORIES is false) */}
        {SHOW_ACCESSORIES && (
          <div className="hidden md:block">
            <div className="flex items-center gap-2 mb-4">
              <p className="label text-foreground">Accessories</p>
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/accessories" className="font-medium text-foreground hover:text-accent block">
                  All Accessories →
                </Link>
              </li>
              {activeSubcategories.map((sub) => (
                <li key={sub.id}>
                  <Link
                    to="/accessories"
                    search={{ sub: sub.id }}
                    className="text-muted-foreground hover:text-foreground truncate block transition"
                  >
                    {sub.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Studio & Care */}
        <div>
          <p className="label mb-4 text-foreground">Studio &amp; Care</p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/studio" className="text-muted-foreground hover:text-foreground block">
                Studio Story
              </Link>
            </li>
            <li>
              <Link to="/journal" className="text-muted-foreground hover:text-foreground block">
                Journal
              </Link>
            </li>
            <li>
              <Link to="/size-chart" className="text-muted-foreground hover:text-foreground block">
                Size &amp; Fit Guide
              </Link>
            </li>
            <li>
              <Link to="/order-process" className="text-muted-foreground hover:text-foreground block">
                How Ordering Works
              </Link>
            </li>
            <li>
              <Link to="/shipping-returns" className="text-muted-foreground hover:text-foreground block">
                Shipping &amp; Returns
              </Link>
            </li>
            <li>
              <Link to="/payment" className="text-muted-foreground hover:text-foreground block">
                Payment &amp; Security
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-muted-foreground hover:text-foreground block">
                Contact &amp; DM
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 md:mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-border pt-6">
        <p className="label">© {COPYRIGHT_YEAR} Yeoubi — All quiet reserved.</p>
        <p className="label font-mono">Kerala, India</p>
      </div>
    </footer>
  );
}
