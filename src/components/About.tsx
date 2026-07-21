import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { company, stats } from "../data/company";
import { AnimatedCounter } from "./ui/AnimatedCounter";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="relative border-t border-white/5 bg-ink py-24 sm:py-32">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-12">
          <div>
            <SectionHeading
              eyebrow={`Since ${company.founded}`}
              title="Forged on the foundry floor"
            />
            <div className="mt-6 space-y-4 text-base sm:text-lg text-steel">
              <p>
                {company.name} started in {company.founded} when {company.founder} set up a single
                furnace in {company.location.district}, {company.location.state}, with one rule
                that hasn't changed since: every casting leaves the floor at the tolerance it was
                poured to, or it doesn't leave at all.
              </p>
              <p>
                Today that furnace has grown into a full manufacturing unit running Aluminium,
                Stainless Steel and Gunmetal alloys side by side — supplying manufacturers,
                fabricators and wholesalers who can't afford a casting that fails mid-duty.
              </p>
            </div>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {company.natureOfBusiness.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-mist">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-quench" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-white/8 bg-iron p-6 sm:p-7"
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-steel">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
