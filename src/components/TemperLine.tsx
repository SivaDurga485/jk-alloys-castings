import { motion, useTransform } from "framer-motion";
import { useTemperProgress } from "../lib/temper";

/**
 * The page's signature element: a vertical gauge that fills and shifts
 * hue along the steel temper-color scale as the visitor scrolls —
 * molten at the hero, quenched steel-blue by the footer.
 */
export function TemperLine() {
  const { scrollYProgress, color } = useTemperProgress();
  const heightPct = useTransform(scrollYProgress, (v) => `${v * 100}%`);

  return (
    <div className="fixed right-4 top-0 bottom-0 z-40 hidden md:flex w-px items-stretch" aria-hidden="true">
      <div className="relative w-px h-full bg-white/10">
        <motion.div className="absolute left-0 top-0 w-px" style={{ height: heightPct, backgroundColor: color }} />
        <motion.div
          className="absolute -left-[3px] w-[7px] h-[7px] rounded-full"
          style={{ top: heightPct, backgroundColor: color, boxShadow: "0 0 12px 2px currentColor" }}
        />
      </div>
    </div>
  );
}
