import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { productCatalog } from "../data/products";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";
import { ProductCard } from "./ProductCard";

export function Products() {
  const [active, setActive] = useState<string>("all");

  const visible = useMemo(() => {
    if (active === "all") return productCatalog;
    return productCatalog.filter((c) => c.slug === active);
  }, [active]);

  return (
    <section id="products" className="relative border-t border-white/5 bg-ink py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Catalogue"
          title="Alloys, ready to spec"
          description="Every line is quoted per kilogram or per piece, starting from the rate below — final pricing depends on grade, tolerance and order volume. Enquire for a formal quote."
        />

        <div className="mt-10 flex gap-2.5 overflow-x-auto pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <FilterChip label="All Products" active={active === "all"} onClick={() => setActive("all")} />
          {productCatalog.map((c) => (
            <FilterChip
              key={c.slug}
              label={c.category}
              active={active === c.slug}
              onClick={() => setActive(c.slug)}
            />
          ))}
        </div>

        <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.flatMap((c) =>
              c.items.map((item) => (
                <ProductCard key={`${c.slug}-${item.name}`} product={item} category={c.category} />
              ))
            )}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}

function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] transition-colors ${
        active
          ? "border-quench bg-quench/15 text-quench"
          : "border-white/10 text-steel hover:border-white/25 hover:text-white"
      }`}
    >
      {label}
    </button>
  );
}
