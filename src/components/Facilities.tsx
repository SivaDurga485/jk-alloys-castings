import { motion } from "framer-motion";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";

const facilities = [
  {
    title: "Manufacturing Unit",
    description: "Furnaces, moulding lines and in-house metallurgy running Aluminium, Stainless Steel and Gunmetal alloys.",
    image: `${import.meta.env.BASE_URL}images/facility-manufacturing.svg`,
  },
  {
    title: "Warehouse",
    description: "Finished-goods storage and dispatch, stocked for wholesale volumes and quick turnarounds.",
    image: `${import.meta.env.BASE_URL}images/facility-warehouse.svg`,
  },
  {
    title: "Machinery",
    description: "In-house tooling and finishing equipment for tight-tolerance, ready-to-fit components.",
    image: `${import.meta.env.BASE_URL}images/facility-machinery.svg`,
  },
];

export function Facilities() {
  return (
    <section id="facilities" className="relative border-t border-white/5 bg-ink py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="On the floor"
          title="Where it gets cast"
          description="A working manufacturing base in Prakasam, Andhra Pradesh — not a trading desk."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {facilities.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group overflow-hidden rounded-2xl border border-white/8 bg-iron"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={f.image}
                  alt={f.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold uppercase text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-steel">{f.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
