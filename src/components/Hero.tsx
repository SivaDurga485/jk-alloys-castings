import { lazy, Suspense, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, MessageCircle } from "lucide-react";
import { company, phoneLinks } from "../data/company";
import { useEnquiry } from "../lib/enquiry";
import { useTemperProgress } from "../lib/temper";
import { useReducedMotion, isWebglSupported } from "../lib/useReducedMotion";
import { SceneBoundary } from "./SceneBoundary";
import { scrollToId } from "../lib/scroll";

const Scene3D = lazy(() => import("./Scene3D"));

function GradientFallback() {
  return (
    <div className="absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_35%,var(--color-pour)_0%,transparent_45%),radial-gradient(circle_at_30%_70%,var(--color-quench)_0%,transparent_45%)] opacity-30 animate-drift" />
    </div>
  );
}

export function Hero() {
  const { requestEnquiry } = useEnquiry();
  const { scrollYProgress } = useTemperProgress();
  const reducedMotion = useReducedMotion();
  const canRender3D = useMemo(() => !reducedMotion && isWebglSupported(), [reducedMotion]);

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-ink">
      <div className="grain" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,90,31,0.14),transparent_60%)]" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col-reverse items-center gap-8 px-5 pt-28 pb-16 sm:px-8 lg:flex-row lg:gap-4 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-xl lg:w-1/2"
        >
          <span className="font-mono text-xs tracking-[0.25em] text-temper uppercase">
            Aluminium &middot; Stainless Steel &middot; Gunmetal &mdash; {company.location.display}
          </span>

          <h1 className="mt-5 font-display text-5xl sm:text-6xl md:text-7xl font-extrabold uppercase leading-[0.92] tracking-tight text-white">
            Poured to spec.
            <br />
            <span style={{ color: "var(--color-pour-light)" }}>Tempered</span> to last.
          </h1>

          <p className="mt-6 max-w-md text-base sm:text-lg text-steel">
            {company.subTagline} Since {company.founded}, {company.founder} has run the floor at{" "}
            {company.name} — every casting poured, machined and inspected in-house.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollToId("products")}
              className="group inline-flex items-center gap-2 rounded-full bg-pour px-6 py-3.5 font-semibold text-ink transition-transform hover:scale-105 active:scale-95"
            >
              View Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => requestEnquiry()}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-semibold text-white transition-colors hover:border-quench hover:text-quench"
            >
              Enquire Now
            </button>
            <a
              href={phoneLinks.whatsapp("Hi, I'd like to enquire about your castings.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-steel transition-colors hover:text-quench"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="relative h-[260px] w-full sm:h-[340px] lg:h-[520px] lg:w-1/2"
        >
          {canRender3D ? (
            <SceneBoundary fallback={<GradientFallback />}>
              <Suspense fallback={<GradientFallback />}>
                <Scene3D scrollYProgress={scrollYProgress} />
              </Suspense>
            </SceneBoundary>
          ) : (
            <GradientFallback />
          )}
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollToId("about")}
        aria-label="Scroll to learn more"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-steel hover:text-white"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown className="h-5 w-5" />
      </motion.button>
    </section>
  );
}
