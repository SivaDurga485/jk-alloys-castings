import { useScroll, useTransform } from "framer-motion";

/**
 * The page's single motion signature: scroll progress mapped onto the
 * temper-color scale steel actually takes as it heats and cools —
 * molten pour-orange at the top, quenched steel-blue by the footer.
 */
export const TEMPER_STOPS: string[] = ["#ff5a1f", "#f2a93b", "#3fa9c7", "#2c7a95"];
// Tuned empirically so orange clears by the time Products is in view; hero height
// is 100svh so the exact crossover point is device-dependent — re-check in dev if
// the catalogue section still reads reddish.
const TEMPER_POSITIONS = [0, 0.15, 0.55, 1];

export function useTemperProgress() {
  const { scrollYProgress } = useScroll();
  const color = useTransform(scrollYProgress, TEMPER_POSITIONS, TEMPER_STOPS);
  return { scrollYProgress, color };
}
