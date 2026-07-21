import { motion } from "framer-motion";
import { Factory, Award, Truck, Users, Layers, Phone } from "lucide-react";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";

const capabilities = [
  {
    icon: Factory,
    title: "In-house, start to finish",
    description: "Every casting is poured, machined and inspected on our own floor — no subcontracted quality gaps.",
  },
  {
    icon: Award,
    title: "14+ years in alloy casting",
    description: "Running Aluminium, Stainless Steel and Gunmetal lines side by side since 2011.",
  },
  {
    icon: Truck,
    title: "Wholesale and retail",
    description: "Bulk orders for manufacturers and fabricators, or smaller runs for direct buyers — same quality bar.",
  },
  {
    icon: Users,
    title: "26–50 skilled hands",
    description: "A dedicated crew across moulding, machining and finishing — not a single-shift operation.",
  },
  {
    icon: Layers,
    title: "9 product lines, one vendor",
    description: "Ci, Aluminium, Stainless Steel and Gunmetal castings from a single supplier — fewer vendors to manage.",
  },
  {
    icon: Phone,
    title: "A direct line to the floor",
    description: "Speak to Krupakar, the proprietor, directly — no call centre, no account-manager hand-offs.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="relative border-t border-white/5 bg-iron/40 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why J K Alloys"
          title="Built for repeat orders"
          description="The things buyers actually check before they commit to a supplier."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="rounded-2xl border border-white/8 bg-iron p-6"
            >
              <cap.icon className="h-6 w-6 text-quench" strokeWidth={1.75} />
              <h3 className="mt-4 font-display text-lg font-bold uppercase text-white">{cap.title}</h3>
              <p className="mt-2 text-sm text-steel">{cap.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
