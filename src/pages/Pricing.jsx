import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Clock } from "lucide-react";
import SEO, { faqSchema } from "@/components/SEO";
import PageHero from "@/components/PageHero";
import PageBackdrop from "@/components/PageBackdrop";
import ClosingCta from "@/components/ClosingCta";
import SpinWheel from "@/components/SpinWheel";
import ElectricBorder from "@/components/reactbits/ElectricBorder";
import ShinyText from "@/components/reactbits/ShinyText";
import { FaqList, Header, Section } from "@/components/home/ui";
import { reveal, stagger, vpOnce } from "@/components/home/anim";
import { BATCHES, COACH_NAMES, SESSION_MINUTES } from "@/data/site";

// Each plan leads with its monthly price; longer terms follow as rows.
const GROUP = [
  { title: "3 Days / Week", days: "Mon, Wed, Fri", plans: [{ duration: "Monthly", price: "3,000" }, { duration: "Quarterly", price: "7,500" }, { duration: "Half Yearly", price: "13,500" }] },
  { title: "5 Days / Week", days: "Mon to Fri", featured: true, plans: [{ duration: "Monthly", price: "4,500" }, { duration: "Quarterly", price: "12,000" }, { duration: "Half Yearly", price: "21,000" }] },
];
const PERSONAL = [
  { title: "3 Days / Week", days: "Mon, Wed, Fri", plans: [{ duration: "Monthly", price: "10,000" }, { duration: "Quarterly", price: "25,500" }] },
  { title: "5 Days / Week", days: "Mon to Fri", featured: true, plans: [{ duration: "Monthly", price: "15,000" }, { duration: "Quarterly", price: "40,000" }] },
];
const GROUP_INCLUDES = [`${SESSION_MINUTES}-minute coached sessions`, "A coach on the floor in every batch", "Free movement assessment"];
const PERSONAL_INCLUDES = [`${SESSION_MINUTES}-minute dedicated sessions`, "Fully personalized plan", "Free movement assessment"];

const OTHER = [
  { kind: "Per Day", name: "Group Session", price: "400" },
  { kind: "Per Day", name: "Personal Training", price: "900" },
  { kind: "Self Training", name: "Monthly Access", price: "3,000" },
];

// Fees questions people actually search for. Rendered on the page *and* sent
// as FAQPage schema, so the answers can surface directly in results.
const FEES_FAQ = [
  {
    q: "How much do calisthenics classes cost in Hyderabad?",
    a: "Coached group training at Cali Terrain is ₹3,000 per month for 3 days a week and ₹4,500 for 5 days. Personal coaching starts at ₹10,000 per month and a drop-in session is ₹400. Across Hyderabad, comparable coached programs generally run between ₹5,600 and ₹10,000 per month.",
  },
  {
    q: "Is there a joining fee or a lock-in period?",
    a: "No. There is no joining fee and no contract. Memberships are monthly. Quarterly and half-yearly plans are available at a lower effective rate if you prefer to pay ahead.",
  },
  {
    q: "What are the batch timings?",
    a: "Batches run Monday to Friday, one hour each. Morning batches start at 5, 6, 7, 8, 9 and 10 AM, running through to 11 AM. Evening batches are 5–6 PM (kids only), 6–7 PM, 7–8 PM and 8–9 PM. We are closed on Saturday and Sunday.",
  },
  {
    q: "Is the trial session really free?",
    a: "Yes. Your first session includes a facility tour, a movement assessment with a coach and a full training session, at no cost and with no obligation to join.",
  },
];

function PlanCard({ title, days, plans, featured, includes, onBookTrial }) {
  const [lead, ...longer] = plans;
  return (
    <motion.div
      variants={reveal}
      className={`flex flex-col p-6 sm:p-8 ${
        featured ? "border-2 border-[#2E8DFF] bg-[#131B25] shadow-[0_0_40px_rgba(46,141,255,0.18)]" : "ct-card"
      }`}
    >
      <h3 className="font-heading text-3xl tracking-wide text-white">{title}</h3>
      <p className="text-xs uppercase tracking-widest text-[#9AA7B6]">{days}</p>
      <p className="tnum mt-6 font-heading text-6xl leading-none text-white">
        <span className={featured ? "text-[#2E8DFF]" : undefined}>₹{lead.price}</span>
        <span className="ml-2 font-body text-sm font-normal text-[#9AA7B6]">/ month</span>
      </p>
      <dl className="mt-6 divide-y divide-[#1E2A38] border-y border-[#1E2A38]">
        {longer.map((p) => (
          <div key={p.duration} className="flex items-baseline justify-between py-3">
            <dt className="text-sm text-[#9AA7B6]">{p.duration}</dt>
            <dd className="tnum font-heading text-2xl tracking-wide text-white">₹{p.price}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-6 flex-1 space-y-2.5">
        {includes.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-[#C6D2DF]">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2E8DFF]" aria-hidden="true" /> {f}
          </li>
        ))}
      </ul>
      <button type="button" onClick={onBookTrial} className={`mt-8 justify-center text-xs ${featured ? "btn-primary" : "btn-secondary"}`}>
        Start With a Free Trial <ArrowRight className="h-4 w-4" />
      </button>
    </motion.div>
  );
}

function PlanGrid({ plans, includes, onBookTrial }) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={vpOnce} variants={stagger} className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {plans.map((plan) => (
        <PlanCard key={plan.title} {...plan} includes={includes} onBookTrial={onBookTrial} />
      ))}
    </motion.div>
  );
}

function Slots({ title, items }) {
  return (
    <div>
      <h3 className="mb-4 text-[11px] font-bold uppercase tracking-widest text-[#2E8DFF]">{title} Batches</h3>
      <ul className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
        {items.map((slot) => {
          const kids = slot.includes("Kids");
          return (
            <li
              key={slot}
              className={`tnum flex items-center gap-2 border px-3 py-2.5 text-sm ${
                kids ? "border-[#2E8DFF]/40 bg-[#2E8DFF]/10 text-white" : "border-[#1E2A38] bg-[#0B1016] text-[#C6D2DF]"
              }`}
            >
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#2E8DFF]" aria-hidden="true" />
              {slot.replace(" (Kids Only)", "")}
              {kids && <span className="ml-auto text-[10px] font-bold uppercase tracking-wider text-[#6FB0FF]">Kids only</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Pricing({ onBookTrial }) {
  const [wheelOpen, setWheelOpen] = useState(false);

  return (
    <div className="relative isolate min-h-screen bg-obsidian pt-24">
      <SEO title="Calisthenics Gym Fees & Batch Timings, Secunderabad" description={`Cali Terrain fees: group training ₹3,000/month, personal coaching ₹10,000/month, drop-in ₹400. One-hour batches Mon–Fri, 5–11 AM and 5–9 PM (5–6 PM kids only). Coaches: ${COACH_NAMES.join(", ")}. Free trial included.`} path="/pricing" schema={[faqSchema(FEES_FAQ)]} />
      <PageBackdrop />
      <PageHero
        eyebrow="Investment in Yourself"
        lines={["MEMBERSHIP", "PLANS"]}
        ghost="₹"
        sub="Flexible pricing for every goal. Group sessions, personal training, and drop-in options."
      />

      <Section id="group">
        <Header
          eyebrow="Group Sessions"
          lines={["Coached Group", "Training."]}
          sub={`${SESSION_MINUTES}-minute sessions with expert coaching in a motivating group environment.`}
        />
        <PlanGrid plans={GROUP} includes={GROUP_INCLUDES} onBookTrial={onBookTrial} />
      </Section>

      <Section id="personal" className="bg-[#0E141C]">
        <Header
          eyebrow="Personal Training"
          lines={["One Coach.", "One Athlete."]}
          sub={`${SESSION_MINUTES}-minute dedicated sessions with a personal coach.`}
        />
        <PlanGrid plans={PERSONAL} includes={PERSONAL_INCLUDES} onBookTrial={onBookTrial} />

        {/* Drop-in and self-training: one rail, not three more cards */}
        <motion.div initial="hidden" whileInView="visible" viewport={vpOnce} variants={reveal} className="mt-14">
          <h3 className="mb-4 text-[11px] font-bold uppercase tracking-widest text-[#9AA7B6]">Flexible Options</h3>
          <dl className="grid divide-y divide-[#1E2A38] border border-[#1E2A38] bg-[#131B25] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {OTHER.map((o) => (
              <div key={o.name} className="flex items-baseline justify-between gap-4 p-6 sm:block">
                <dt>
                  <span className="block text-[11px] font-bold uppercase tracking-widest text-[#2E8DFF]">{o.kind}</span>
                  <span className="text-sm text-white">{o.name}</span>
                </dt>
                <dd className="tnum font-heading text-4xl leading-none text-white sm:mt-4">₹{o.price}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </Section>

      <Section id="timings">
        <Header
          eyebrow="Schedule"
          lines={["Batch", "Timings."]}
          sub={`Choose a batch that fits your routine. Every session is ${SESSION_MINUTES} minutes, coached by ${COACH_NAMES.slice(0, -1).join(", ")} & ${COACH_NAMES.at(-1)}.`}
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
          variants={reveal}
          className="grid gap-8 border border-[#1E2A38] bg-[#131B25] p-6 sm:p-8 md:grid-cols-2 md:gap-10"
        >
          <Slots title="Morning" items={BATCHES.morning} />
          <Slots title="Evening" items={BATCHES.evening} />
        </motion.div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#9AA7B6]">
          Monday to Friday. The 5:00–6:00 PM group batch is reserved exclusively for kids (ages 6–16); all
          other group batches are open to adults 16+. Personal training runs on the same hourly slots.
        </p>
      </Section>

      {/* overflow-hidden: the ElectricBorder canvas bleeds 60px past the card
          and would otherwise cause horizontal scroll on mobile */}
      <section className="overflow-hidden bg-[#0E141C] px-6 py-20 sm:py-24">
        <motion.div initial="hidden" whileInView="visible" viewport={vpOnce} variants={reveal} className="mx-auto max-w-4xl">
          {/* React Bits ElectricBorder: the one "live wire" moment on the page */}
          <ElectricBorder color="#2E8DFF" lightColor="#6FB0FF" speed={0.9} chaos={0.07} borderRadius={2}>
            <div className="relative overflow-hidden bg-[#131B25] p-8 text-center sm:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.3em]">
                <ShinyText text="New Member Offer" speed={2.4} delay={1.6} />
              </p>
              <h2 className="ct-display mt-4 text-4xl sm:text-5xl">
                <span className="block">Spin The Wheel.</span>
                <span className="accent block">Earn Your Discount.</span>
              </h2>
              <p className="ct-sub mx-auto mt-4 max-w-lg text-sm">
                Every new member gets to spin for a joining offer. Some prizes you win outright, some you earn on the bar.
              </p>
              <button type="button" onClick={() => setWheelOpen(true)} className="btn-primary mx-auto mt-7 text-sm">
                Spin The Wheel <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </ElectricBorder>
        </motion.div>
      </section>

      {/* Fees FAQ — rendered copy that also backs the FAQPage schema above */}
      <Section id="fees-faq">
        <Header eyebrow="Fees FAQ" lines={["Common", "Questions."]} center />
        <FaqList items={FEES_FAQ} />
      </Section>

      <ClosingCta
        lines={["Start With A", "Free Trial."]}
        sub="Not sure which plan fits you? Your first session is free and includes a movement assessment with a coach."
        onBookTrial={onBookTrial}
        track="pricing_closing"
      />

      {wheelOpen && <SpinWheel onClose={() => setWheelOpen(false)} />}
    </div>
  );
}
