import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Eyebrow, Heading } from "@/components/home/ui";
import { reveal, stagger, vpOnce } from "@/components/home/anim";
import { waLink } from "@/data/site";
import { trackWhatsApp } from "@/lib/analytics";

// One closing band for every inner page: deep field, blue light from above,
// two-tone display heading, the trial CTA and a WhatsApp fallback. Replaces
// the per-page hand-rolled bands (flat blue washes, dot-grid panels).
export default function ClosingCta({
  eyebrow = "Next Step",
  lines,
  sub,
  cta = "Book a Free Trial",
  onBookTrial,
  track = "closing_cta",
}) {
  return (
    <section className="relative isolate overflow-hidden border-t border-[#1E2A38] bg-[#03070D] px-6 py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(80%_120%_at_50%_0%,rgba(46,141,255,0.16),transparent_62%)]" />
      <div aria-hidden="true" className="page-hero__grid -z-10" />
      <div aria-hidden="true" className="hero-grain pointer-events-none absolute inset-0 -z-10 opacity-30" />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={vpOnce}
        className="mx-auto max-w-3xl text-center"
      >
        <Eyebrow center>{eyebrow}</Eyebrow>
        <Heading lines={lines} center size="text-5xl sm:text-6xl lg:text-7xl" className="mt-5" />
        {sub && (
          <motion.p variants={reveal} className="ct-sub mx-auto mt-6 max-w-xl text-base">
            {sub}
          </motion.p>
        )}
        <motion.div variants={reveal} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button type="button" onClick={onBookTrial} className="btn-primary text-sm">
            {cta} <ArrowRight className="h-4 w-4" />
          </button>
          <a
            href={waLink("Hi, I'd like to know more about Cali Terrain.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsApp(track)}
            className="btn-secondary text-sm"
          >
            <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
          </a>
        </motion.div>
        <motion.p variants={reveal} className="mt-5 text-xs tracking-wide text-white/60">
          No experience needed. Your first session is free.
        </motion.p>
      </motion.div>
    </section>
  );
}
