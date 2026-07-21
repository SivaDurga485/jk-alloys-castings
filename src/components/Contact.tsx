import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MapPin, MessageCircle, Phone, Mail, AlertCircle } from "lucide-react";
import { company, phoneLinks } from "../data/company";
import { allProducts } from "../data/products";
import { useEnquiry } from "../lib/enquiry";
import { Container } from "./ui/Container";
import { SectionHeading } from "./ui/SectionHeading";

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

type Status = "idle" | "sending" | "success" | "error";

export function Contact() {
  const { selectedProduct, setSelectedProduct } = useEnquiry();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const mailtoHref = phoneLinks.mailtoFallback(
    `Enquiry — ${selectedProduct || "J K Alloys Castings"}`,
    `Name: ${name}\nPhone: ${phone}\nProduct of interest: ${selectedProduct}\n\n${message}`
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!WEB3FORMS_KEY) {
      window.location.href = mailtoHref;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Website enquiry — ${selectedProduct || "General"}`,
          from_name: name,
          name,
          phone,
          product_of_interest: selectedProduct,
          message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setName("");
        setPhone("");
        setMessage("");
        setSelectedProduct("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative border-t border-white/5 bg-ink py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Get a quote"
          title="Tell us what you need cast"
          description="Send an enquiry, call, or message us on WhatsApp — Krupakar reads every one personally."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-5 lg:gap-10">
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 rounded-2xl border border-white/8 bg-iron p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name">
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="input"
                />
              </Field>
              <Field label="Phone number">
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  className="input"
                />
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Product of interest">
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="input"
                >
                  <option value="">Select a product (optional)</option>
                  {allProducts.map((p) => {
                    const label = `${p.category} — ${p.name}`;
                    return (
                      <option key={label} value={label}>
                        {label}
                      </option>
                    );
                  })}
                </select>
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Message">
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Quantity, grade, tolerance, delivery timeline — whatever you have."
                  rows={4}
                  className="input resize-none"
                />
              </Field>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 w-full rounded-full bg-pour px-6 py-3.5 font-semibold text-ink transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-60 sm:w-auto"
            >
              {status === "sending" ? "Sending…" : "Send Enquiry"}
            </button>

            {status === "success" && (
              <p className="mt-4 flex items-center gap-2 text-sm text-quench">
                <CheckCircle2 className="h-4 w-4" /> Enquiry sent — we'll get back to you shortly.
              </p>
            )}
            {status === "error" && (
              <p className="mt-4 flex items-center gap-2 text-sm text-pour-light">
                <AlertCircle className="h-4 w-4" /> Something went wrong. Please call/WhatsApp us instead, or{" "}
                <a href={mailtoHref} className="underline underline-offset-2">
                  send an email
                </a>
                .
              </p>
            )}
            {status === "idle" && (
              <p className="mt-4 text-xs text-steel">
                Prefer email?{" "}
                <a href={mailtoHref} className="underline underline-offset-2 hover:text-white">
                  Open your mail app
                </a>{" "}
                with this enquiry pre-filled instead.
              </p>
            )}
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            <a
              href={phoneLinks.whatsapp("Hi, I'd like to enquire about your castings.")}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-white/8 bg-iron p-5 transition-colors hover:border-quench/50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-quench/15 text-quench">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-semibold text-white">WhatsApp</div>
                <div className="font-mono text-sm text-steel">{company.phone.display}</div>
              </div>
            </a>

            <a
              href={phoneLinks.tel}
              className="flex items-center gap-4 rounded-2xl border border-white/8 bg-iron p-5 transition-colors hover:border-pour/50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pour/15 text-pour-light">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-semibold text-white">Call {company.contactPerson}</div>
                <div className="font-mono text-sm text-steel">{company.phone.display}</div>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-white/8 bg-iron p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-mist">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-semibold text-white">Visit the unit</div>
                <div className="text-sm text-steel">{company.location.display}</div>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-white/8 bg-iron p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-mist">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-semibold text-white">Contact person</div>
                <div className="text-sm text-steel">
                  {company.contactPerson} — {company.contactRole}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.15em] text-steel">{label}</span>
      {children}
    </label>
  );
}
