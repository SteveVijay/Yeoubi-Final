import { Link } from "@tanstack/react-router";
import { ChevronDown, Heart, Menu, Search, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { SHOW_ACCESSORIES } from "@/config/site";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import yeoubiWordmark from "@/assets/yeoubi-wordmark.png";
import { SearchDialog } from "./search-dialog";
import { WishlistDrawer } from "./wishlist-drawer";

/**
 * Site nav — persistent across every page.
 * Clean, minimal, non-confusing structure:
 * Collection -> UB Original Tees, Scarves, Accessories.
 */
export function Nav({ variant = "solid" }: { variant?: "overlay" | "solid" }) {
  const { items, openBag, lastAddedAt } = useCart();
  const { wishlist, setWishlistOpen } = useWishlist();
  const [bump, setBump] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [collectionMenuOpen, setCollectionMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [delayIntro] = useState(() => {
    if (variant !== "overlay" || typeof window === "undefined") return false;
    return !(window as Window & { __yeoubiLoaded?: boolean }).__yeoubiLoaded;
  });
  const [dropdownPos, setDropdownPos] = useState<{ left: number; top: number }>({ left: 0, top: 56 });
  const collectionBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function openCollectionMenu() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (collectionBtnRef.current) {
      const rect = collectionBtnRef.current.getBoundingClientRect();
      setDropdownPos({ left: rect.left, top: rect.bottom });
    }
    setCollectionMenuOpen(true);
  }

  function scheduleCloseCollectionMenu() {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setCollectionMenuOpen(false);
    }, 150);
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    const handleResize = () => {
      setCollectionMenuOpen(false);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!lastAddedAt) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 500);
    return () => clearTimeout(t);
  }, [lastAddedAt]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Keyboard shortcut Cmd+K or Ctrl+K for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const useDifferenceBlend = variant === "overlay" && !mobileMenuOpen;
  const showBackdrop = variant === "solid" || scrolled || mobileMenuOpen;
  const isOverlayMode = variant === "overlay" && !scrolled && !mobileMenuOpen;
  const navTextClass = "text-[11px] font-medium uppercase tracking-[0.16em]";
  const linkClass = useDifferenceBlend
    ? `${navTextClass} !text-white/85 transition-colors duration-200 hover:!text-white`
    : `${navTextClass} transition-colors duration-200 hover:text-foreground text-muted-foreground`;

  return (
    <>
      {/* Separate GPU-composited backdrop layer — fades smoothly without layout jump or blend snap */}
      <div
        aria-hidden="true"
        className={`fixed inset-x-0 top-0 z-30 h-[52px] sm:h-[56px] md:h-[58px] border-b border-border/80 bg-background/90 backdrop-blur-md shadow-sm pointer-events-none transition-opacity duration-300 ease-out ${showBackdrop ? "opacity-100" : "opacity-0"
          }`}
      />

      <motion.header
        className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-3 sm:px-6 md:px-6 md:py-3.5 pt-[max(0.75rem,env(safe-area-inset-top))] ${useDifferenceBlend ? "mix-blend-difference" : ""
          }`}
        initial={delayIntro ? { opacity: 0, y: -10 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: delayIntro ? 1.8 : 0 }}
      >
        {/* Mobile Left Controls: Menu + Search beside each other */}
        <div className="flex items-center gap-1 md:hidden z-50">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className={`flex items-center gap-1.5 -ml-1.5 p-1.5 transition-colors ${navTextClass} ${
              useDifferenceBlend ? "!text-white" : "text-foreground"
            }`}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <motion.span
              animate={{ rotate: mobileMenuOpen ? 90 : 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="flex items-center"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </motion.span>
            <span className="hidden sm:inline">{mobileMenuOpen ? "CLOSE" : "MENU"}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setSearchOpen(true);
            }}
            className={`p-1.5 rounded-full transition-colors duration-200 ${
              useDifferenceBlend ? "!text-white/85 hover:!text-white" : "text-muted-foreground hover:text-foreground"
            }`}
            title="Search catalog (Cmd+K)"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </button>
        </div>

        {/* Bold Cursive Brand Wordmark (Blends & inverts with background via mix-blend-difference) */}
        <Link
          to="/"
          onClick={() => {
            setMobileMenuOpen(false);
            setCollectionMenuOpen(false);
          }}
          className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 z-50 transition-opacity hover:opacity-80 flex items-center"
          aria-label="Yeoubi Home"
        >
          <img
            src={yeoubiWordmark}
            alt="Yeoubi"
            width={1200}
            height={531}
            loading="eager"
            decoding="sync"
            className="h-6 sm:h-7 md:h-7 w-auto object-contain select-none"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-6 lg:gap-8 md:flex relative">
          <div
            className="relative flex items-center"
            onMouseEnter={openCollectionMenu}
            onMouseLeave={scheduleCloseCollectionMenu}
          >
            <button
              ref={collectionBtnRef}
              type="button"
              onClick={() => (collectionMenuOpen ? setCollectionMenuOpen(false) : openCollectionMenu())}
              className={`${linkClass} flex items-center gap-1 focus:outline-none`}
            >
              <span>Collection</span>
              <ChevronDown
                className={`h-3 w-3 transition-transform duration-200 ${collectionMenuOpen ? "rotate-180" : ""
                  }`}
              />
            </button>
          </div>

          <Link to="/shop" className={linkClass}>
            Shop All
          </Link>
          {SHOW_ACCESSORIES && (
            <Link to="/accessories" className={linkClass}>
              Accessories
            </Link>
          )}
          <Link to="/studio" className={linkClass}>
            Studio
          </Link>
          <Link to="/journal" className={linkClass}>
            Journal
          </Link>
        </nav>

        {/* Right Action Icons (Desktop: Search, Wishlist, Bag | Mobile: Wishlist, Bag) */}
        <div className="flex items-center gap-1.5 sm:gap-3 md:gap-4">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className={`hidden md:inline-flex p-1.5 rounded-full transition-colors duration-200 ${
              useDifferenceBlend ? "!text-white/85 hover:!text-white" : "text-muted-foreground hover:text-foreground"
            }`}
            title="Search catalog (Cmd+K)"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            className={`relative p-1.5 rounded-full transition-colors duration-200 ${useDifferenceBlend ? "!text-white/85 hover:!text-white" : "text-muted-foreground hover:text-foreground"
              }`}
            title="Wishlist"
            aria-label="Wishlist"
          >
            <Heart className="h-4 w-4" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-accent text-background font-mono text-[9px] font-bold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              openBag();
            }}
            className={`flex items-center gap-1.5 py-1 pl-1 z-50 transition-colors duration-200 ${navTextClass} ${useDifferenceBlend ? "!text-white" : "text-foreground"
              }`}
            aria-label={`Open Bag (${items.length} items)`}
          >
            <span>Bag</span>
            <motion.span
              className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 font-mono text-[10px] text-background font-semibold"
              animate={bump ? { scale: [1, 1.5, 1] } : { scale: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              {items.length}
            </motion.span>
          </button>
        </div>
      </motion.header>

      {/* Collection Dropdown rendered outside mix-blend-difference header so it stays crisp and legible */}
      <AnimatePresence>
        {collectionMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            style={{ top: dropdownPos.top, left: dropdownPos.left }}
            onMouseEnter={openCollectionMenu}
            onMouseLeave={scheduleCloseCollectionMenu}
            className="fixed pt-3 w-60 z-50 hidden md:block"
          >
            <div className="rounded-xl border border-white/15 bg-[#161514]/95 backdrop-blur-xl p-3 shadow-2xl space-y-1 text-left">
              <Link
                to="/shop"
                onClick={() => setCollectionMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-mono font-medium text-accent hover:bg-white/10 transition"
              >
                Shop All Pieces →
              </Link>
              <Link
                to="/tees"
                onClick={() => setCollectionMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-mono text-white hover:bg-white/10 hover:text-accent transition"
              >
                Yeoubi Original Tees
              </Link>
              <Link
                to="/scarves"
                onClick={() => setCollectionMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-mono text-white hover:bg-white/10 hover:text-accent transition"
              >
                Scarves
              </Link>
              {SHOW_ACCESSORIES && (
                <Link
                  to="/accessories"
                  onClick={() => setCollectionMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-sm font-mono text-white hover:bg-white/10 hover:text-accent transition"
                >
                  Accessories
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instant Search Modal */}
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />

      {/* Wishlist Drawer */}
      <WishlistDrawer />

      {/* Fullscreen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-background/95 px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-20 sm:pt-24 backdrop-blur-2xl md:hidden overflow-y-auto"
          >
            <div className="space-y-6">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchOpen(true);
                }}
                className="w-full flex items-center justify-between p-3 rounded-lg bg-surface border border-border/60 text-muted-foreground font-mono text-xs"
              >
                <span>Search catalog or pieces...</span>
                <Search className="h-4 w-4 text-accent" />
              </button>

              <div className="space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Collection
                </p>
                <Link
                  to="/shop"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-display text-3xl text-accent hover:underline transition"
                >
                  Shop All Pieces →
                </Link>
                <Link
                  to="/tees"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-display text-3xl text-foreground hover:text-accent transition"
                >
                  Yeoubi Original Tees
                </Link>
                <Link
                  to="/scarves"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-display text-3xl text-foreground hover:text-accent transition"
                >
                  Scarves
                </Link>
                {SHOW_ACCESSORIES && (
                  <Link
                    to="/accessories"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-display text-3xl text-foreground hover:text-accent transition"
                  >
                    Accessories
                  </Link>
                )}
              </div>

              <div className="space-y-3 pt-4 border-t border-border/60">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Studio
                </p>
                <Link
                  to="/studio"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-lg font-mono text-foreground hover:text-accent transition"
                >
                  Studio Story
                </Link>
                <Link
                  to="/journal"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-lg font-mono text-foreground hover:text-accent transition"
                >
                  Journal
                </Link>
              </div>
            </div>

            <div className="border-t border-border/60 pt-4 flex items-center justify-between text-xs text-muted-foreground font-mono">
              <span>YEOUBI</span>
              <span>© 2026 Kerala, IN</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
