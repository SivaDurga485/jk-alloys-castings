import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "../data/products";
import { useEnquiry } from "../lib/enquiry";

export function ProductCard({ product, category }: { product: Product; category: string }) {
  const { requestEnquiry } = useEnquiry();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/8 bg-iron p-6 transition-colors hover:border-white/30"
    >
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-15"
      />

      <div className="relative aspect-square overflow-hidden rounded-xl bg-neutral-100 p-3">
        <img
          src={product.image}
          alt={product.name}
          width={1000}
          height={1000}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </div>

      <div className="relative mt-5">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">{category}</span>
        <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-tight text-white">
          {product.name}
        </h3>
        {product.note && <p className="mt-2 text-sm text-steel">{product.note}</p>}
      </div>

      <div className="relative mt-6 flex items-end justify-between gap-3">
        <div className="font-mono">
          <div className="text-[10px] uppercase tracking-[0.15em] text-steel">Starting from</div>
          <div className="text-xl font-medium text-temper">
            &#8377;{product.price}
            <span className="text-sm text-steel"> / {product.unit}</span>
          </div>
        </div>
        <button
          onClick={() => requestEnquiry(`${category} — ${product.name}`)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:border-quench hover:bg-quench/10 hover:text-quench"
        >
          Enquire
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
