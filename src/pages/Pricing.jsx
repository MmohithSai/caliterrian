import { useState } from "react";
import { ChevronRight, Clock, Users, User, Gift } from "lucide-react";
import SEO, { faqSchema } from "@/components/SEO";
import PageHero from "@/components/PageHero";
import SpinWheel from "@/components/SpinWheel";
import PageBackdrop from "@/components/PageBackdrop";
import ElectricBorder from "@/components/reactbits/ElectricBorder";
import ShinyText from "@/components/reactbits/ShinyText";
import { useScrollReveal } from "@/lib/useScrollReveal";
import { BATCHES, COACH_NAMES, SESSION_MINUTES } from "@/data/site";

const G3 = [{ duration: "Monthly", price: "3,000" }, { duration: "Quarterly", price: "7,500" }, { duration: "Half Yearly", price: "13,500" }];
const G5 = [{ duration: "Monthly", price: "4,500" }, { duration: "Quarterly", price: "12,000" }, { duration: "Half Yearly", price: "21,000" }];
const P3 = [{ duration: "Monthly", price: "10,000" }, { duration: "Quarterly", price: "25,500" }];
const P5 = [{ duration: "Monthly", price: "15,000" }, { duration: "Quarterly", price: "40,000" }];
const GM = BATCHES.morning;
const GE = BATCHES.evening;
// Personal training runs the same hourly grid; the kids-only label only
// applies to the group floor, so it is stripped here.
const PM = GM;
const PE = GE.map((t) => t.replace(" (Kids Only)", ""));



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

function PriceCard({ plans, title, subtitle, icon: Icon, highlight }) {
  return (
    <div className={`bg-[#131B25] border p-6 scroll-fade card-glow ${highlight ? "border-[#2E8DFF]/50" : "border-white/5"}`}>
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-10 h-10 flex items-center justify-center ${highlight ? "bg-[#2E8DFF]/20 border-[#2E8DFF]/40" : "bg-white/5 border-white/10"} border`}>
          <Icon className={`w-5 h-5 ${highlight ? "text-[#2E8DFF]" : "text-[#9AA7B6]"}`} />
        </div>
        <div>
          <h3 className="font-heading text-xl text-white tracking-wide">{title}</h3>
          <p className="text-[#8A99AB] text-xs uppercase tracking-wider">{subtitle}</p>
        </div>
      </div>
      <div className="space-y-3">
        {plans.map((p, i) => (
          <div key={i} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
            <span className="text-[#9AA7B6] text-sm">{p.duration}</span>
            <span className="font-heading text-2xl text-white tracking-wide"><span className="text-[#2E8DFF] text-base mr-1">₹</span>{p.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TimingBlock({ title, icon: Icon, morning, evening }) {
  return (
    <div className="bg-[#131B25] border border-white/5 p-6 scroll-fade">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 bg-[#2E8DFF]/10 border border-[#2E8DFF]/30 flex items-center justify-center"><Icon className="w-5 h-5 text-[#2E8DFF]" /></div>
        <h3 className="font-heading text-xl text-white tracking-wide">{title}</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#2E8DFF] mb-3">Morning Batches</p>
          <div className="space-y-2">
            {morning.map((t, i) => (<div key={i} className="flex items-center gap-2 text-[#9AA7B6] text-sm"><Clock className="w-3.5 h-3.5 text-[#5C6B7C] flex-shrink-0" /> {t}</div>))}
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#2E8DFF] mb-3">Evening Batches</p>
          <div className="space-y-2">
            {evening.map((t, i) => (<div key={i} className="flex items-center gap-2 text-[#9AA7B6] text-sm"><Clock className="w-3.5 h-3.5 text-[#5C6B7C] flex-shrink-0" /><span className={t.includes("Kids") ? "text-[#2E8DFF] font-medium" : ""}>{t}</span></div>))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Pricing({ onBookTrial }) {
  const [wheelOpen, setWheelOpen] = useState(false);
  useScrollReveal();

  return (
    <div className="relative isolate pt-24 min-h-screen bg-obsidian">
      <SEO title="Calisthenics Gym Fees & Batch Timings, Secunderabad" description={`Cali Terrain fees: group training ₹3,000/month, personal coaching ₹10,000/month, drop-in ₹400. One-hour batches Mon–Fri, 5–11 AM and 5–9 PM (5–6 PM kids only). Coaches: ${COACH_NAMES.join(", ")}. Free trial included.`} path="/pricing" schema={[faqSchema(FEES_FAQ)]} />
      <PageBackdrop />
      <PageHero
        eyebrow="Investment in Yourself"
        lines={["MEMBERSHIP", "PLANS"]}
        ghost="₹"
        sub="Flexible pricing for every goal. Group sessions, personal training, and drop-in options."
      />

      {/* Group Sessions */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-10 scroll-fade">
          <p className="section-tag">Group Sessions</p>
          <h2 className="font-heading text-4xl sm:text-5xl text-white leading-none">GROUP TRAINING</h2>
          <p className="text-[#8A99AB] text-sm mt-2">{SESSION_MINUTES}-minute sessions with expert coaching in a motivating group environment.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PriceCard plans={G3} title="3 DAYS / WEEK" subtitle="Mon, Wed, Fri" icon={Users} />
          <PriceCard plans={G5} title="5 DAYS / WEEK" subtitle="Mon - Fri" icon={Users} highlight />
        </div>
      </section>
      <div className="section-divider" />

      {/* Personal Training */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-10 scroll-fade">
          <p className="section-tag">Personal Training</p>
          <h2 className="font-heading text-4xl sm:text-5xl text-white leading-none">1-ON-1 COACHING</h2>
          <p className="text-[#8A99AB] text-sm mt-2">60-minute dedicated sessions with a personal coach.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PriceCard plans={P3} title="3 DAYS / WEEK" subtitle="Mon, Wed, Fri" icon={User} />
          <PriceCard plans={P5} title="5 DAYS / WEEK" subtitle="Mon - Fri" icon={User} highlight />
        </div>
      </section>
      <div className="section-divider" />

      {/* Other Packages */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-10 scroll-fade">
          <p className="section-tag">Flexible Options</p>
          <h2 className="font-heading text-4xl sm:text-5xl text-white leading-none">OTHER PACKAGES</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-[#131B25] border border-white/5 p-6 text-center scroll-fade card-glow">
            <p className="text-xs font-bold uppercase tracking-widest text-[#8A99AB] mb-2">Per Day</p>
            <p className="text-[#9AA7B6] text-sm mb-1">Group Session</p>
            <p className="font-heading text-3xl text-white"><span className="text-[#2E8DFF] text-lg mr-1">₹</span>400</p>
          </div>
          <div className="bg-[#131B25] border border-white/5 p-6 text-center scroll-fade card-glow">
            <p className="text-xs font-bold uppercase tracking-widest text-[#8A99AB] mb-2">Per Day</p>
            <p className="text-[#9AA7B6] text-sm mb-1">Personal Training</p>
            <p className="font-heading text-3xl text-white"><span className="text-[#2E8DFF] text-lg mr-1">₹</span>900</p>
          </div>
          <div className="bg-[#131B25] border border-[#2E8DFF]/30 p-6 text-center scroll-fade card-glow">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2E8DFF] mb-2">Self Training</p>
            <p className="text-[#9AA7B6] text-sm mb-1">Monthly Access</p>
            <p className="font-heading text-3xl text-white"><span className="text-[#2E8DFF] text-lg mr-1">₹</span>3,000</p>
          </div>
        </div>
      </section>
      <div className="section-divider" />

      {/* Batch Timings */}
      <section className="bg-[#0E141C] py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 scroll-fade">
            <p className="section-tag">Schedule</p>
            <h2 className="font-heading text-4xl sm:text-5xl text-white leading-none">BATCH TIMINGS</h2>
            <p className="text-[#8A99AB] text-sm mt-2">Choose a batch that fits your routine. Every session is {SESSION_MINUTES} minutes, coached by {COACH_NAMES.slice(0, -1).join(", ")} &amp; {COACH_NAMES.slice(-1)}.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TimingBlock title="GROUP SESSIONS" icon={Users} morning={GM} evening={GE} />
            <TimingBlock title="PERSONAL TRAINING" icon={User} morning={PM} evening={PE} />
          </div>
          <p className="text-[#8A99AB] text-xs mt-6 scroll-fade">The 5:00–6:00 PM evening batch is reserved exclusively for kids (ages 6–16). All other batches are open to adults 16+.</p>
        </div>
      </section>

      {/* Spin Wheel */}
      {/* overflow-hidden: the ElectricBorder canvas bleeds 60px past the card
          and would otherwise cause horizontal scroll on mobile */}
      <section className="py-16 px-6 overflow-hidden">
        <div className="max-w-4xl mx-auto scroll-fade">
          {/* React Bits ElectricBorder: the one "live wire" moment on the page */}
          <ElectricBorder color="#2E8DFF" lightColor="#6FB0FF" speed={0.9} chaos={0.07} borderRadius={2}>
            <div className="relative bg-gradient-to-r from-[#2E8DFF]/10 via-[#131B25] to-[#2E8DFF]/10 p-8 sm:p-12 text-center overflow-hidden">
              <Gift className="w-10 h-10 text-[#2E8DFF] mx-auto mb-4 animate-bounce motion-reduce:animate-none" />
              <p className="text-xs font-bold uppercase tracking-[0.3em] mb-2">
                <ShinyText text="New Member Offer" speed={2.4} delay={1.6} />
              </p>
              <h2 className="font-heading text-4xl sm:text-5xl text-white leading-none mb-3">SPIN THE WHEEL<br /><span className="text-[#2E8DFF]">FOR DISCOUNTS</span></h2>
              <p className="text-[#9AA7B6] text-sm max-w-lg mx-auto mb-6">Every new member gets to spin our lucky wheel for exclusive discounts!</p>
              <button onClick={() => setWheelOpen(true)} className="btn-primary text-sm mx-auto">Spin the Wheel Now! <ChevronRight className="w-4 h-4" /></button>
            </div>
          </ElectricBorder>
        </div>
      </section>

      {/* Fees FAQ — rendered copy that also backs the FAQPage schema above */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="mb-8 scroll-fade">
          <p className="section-tag">Fees FAQ</p>
          <h2 className="font-heading text-4xl sm:text-5xl text-white leading-none">COMMON QUESTIONS</h2>
        </div>
        <dl className="divide-y divide-white/5 border-y border-white/5">
          {FEES_FAQ.map(({ q, a }) => (
            <div key={q} className="py-6 scroll-fade">
              <dt className="text-white font-semibold text-base mb-2">{q}</dt>
              <dd className="text-[#9AA7B6] text-sm leading-relaxed">{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center scroll-fade">
          <h2 className="font-heading text-4xl sm:text-5xl text-white leading-none mb-4">START WITH A <span className="text-[#2E8DFF]">FREE TRIAL</span></h2>
          <p className="text-[#9AA7B6] text-sm mb-8 max-w-lg mx-auto">Not sure which plan fits you? Book a FREE trial session.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={onBookTrial} className="btn-primary text-sm">Book Free Trial <ChevronRight className="w-4 h-4" /></button>
            <a href="https://wa.me/918688458907?text=Hi%2C%20I%20want%20to%20know%20about%20Cali%20Terrain%20membership%20plans." target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm">Ask on WhatsApp</a>
          </div>
        </div>
      </section>
      <SpinWheel open={wheelOpen} onClose={() => setWheelOpen(false)} />
    </div>
  );
}
