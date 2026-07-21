import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { scrollToId } from "../lib/scroll";
import { useEnquiry } from "../lib/enquiry";

const LINKS = [
  { id: "about", label: "About" },
  { id: "products", label: "Products" },
  { id: "facilities", label: "Facilities" },
  { id: "why-us", label: "Why Us" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);
  const { requestEnquiry } = useEnquiry();

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        condensed ? "bg-ink/85 backdrop-blur-md border-b border-white/5 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        <button onClick={() => go("home")} className="flex items-baseline gap-1.5">
          <span className="font-display text-xl font-extrabold uppercase tracking-tight text-white">
            J K Alloys
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-temper">Castings</span>
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => go(link.id)}
              className="font-mono text-xs uppercase tracking-[0.15em] text-steel transition-colors hover:text-white"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => requestEnquiry()}
            className="rounded-full bg-pour px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:scale-105"
          >
            Enquire Now
          </button>
        </nav>

        <button
          onClick={() => setOpen((o) => !o)}
          className="text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/5 bg-ink/95 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => go(link.id)}
                  className="py-2.5 text-left font-mono text-sm uppercase tracking-[0.15em] text-steel hover:text-white"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setOpen(false);
                  requestEnquiry();
                }}
                className="mt-2 rounded-full bg-pour px-5 py-3 text-center text-sm font-semibold text-ink"
              >
                Enquire Now
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
