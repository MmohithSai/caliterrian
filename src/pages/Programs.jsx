import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Plus } from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import PageBackdrop from "@/components/PageBackdrop";
import ClosingCta from "@/components/ClosingCta";
import { Header, MediaSlot, Section } from "@/components/home/ui";
import { reveal, stagger, vpOnce } from "@/components/home/anim";
import { lowPower, useClientValue } from "@/lib/device";

// Decorative only, and hidden below `sm` anyway — never load three.js for it
// on a phone or a low-power device.
const SilhouetteBackdrop3D = lazy(() => import("@/components/home/SilhouetteBackdrop3D"));

const PROGRAMS_DATA = [
  { id: "adult-calisthenics", title: "Adult Calisthenics", emoji: "🏋️", description: "Build strength, control and athletic movement using only your bodyweight. Master the fundamentals and progress to advanced skills. Our adult calisthenics classes in Hyderabad run in coached morning and evening batches at Bowenpally, Secunderabad.", benefits: ["Pull-up & dip strength", "Core and grip stability", "Body composition improvement", "Skill-based progression"], level: "Beginner to Advanced", ageGroup: "16+ years", outcome: "A strong, athletic body with complete bodyweight mastery", image: "/disciplines/calisthenics.webp" },
  { id: "kids-calisthenics", title: "Kids Calisthenics", emoji: "⚡", description: "Build athletic foundation, coordination, discipline and confidence in children through fun and structured bodyweight training. Kids calisthenics classes in Hyderabad for ages 6–16, in age-banded evening batches that fit around school hours.", benefits: ["Coordination & body awareness", "Confidence building", "Discipline & focus", "Athletic development for any sport"], level: "Beginner to Intermediate", ageGroup: "6-16 years", outcome: "A fit, confident, athletically capable child", image: "/transformations/kiran-kids.webp" },
  { id: "bodyweight-strength", title: "Bodyweight Strength Training", emoji: "💪", description: "Master the fundamentals of bodyweight strength: pull-ups, dips, push-ups, rows, core control and full-body strength. Bodyweight strength training in Secunderabad with bars at eight heights, rings and every band strength on the floor.", benefits: ["Progressive pull-up training", "Dip and push-up mastery", "Core strength foundation", "Grip and wrist strength"], level: "Beginner to Advanced", ageGroup: "16+ years", outcome: "Complete upper body strength and functional core power", image: "/disciplines/strength.webp" },
  { id: "weight-loss", title: "Weight Loss Program", emoji: "🔥", description: "Burn fat and build lean muscle through structured bodyweight conditioning, circuit training and progressive overload. A weight loss program built on calisthenics conditioning: no treadmill hours, and nutrition guidance included.", benefits: ["Fat burning conditioning", "Lean muscle building", "Metabolic training", "Nutrition guidance"], level: "Beginner to Intermediate", ageGroup: "All ages", outcome: "Measurable fat loss and a lean, strong physique", image: "/stories/prerana-weightloss.webp" },
  { id: "functional-fitness", title: "Functional Fitness", emoji: "⚙️", description: "Train movements that transfer to real-world performance. Build strength, endurance, agility and conditioning. Functional fitness and HYROX-style conditioning at our Bowenpally facility's performance lane.", benefits: ["Real-world strength patterns", "Cardio conditioning", "Agility and coordination", "Full-body athleticism"], level: "All Levels", ageGroup: "16+ years", outcome: "A functionally fit body ready for any physical challenge", image: "/disciplines/functional.webp" },
  { id: "mobility", title: "Mobility & Flexibility", emoji: "🤸", description: "Improve joint health, posture, flexibility and movement quality through targeted mobility training. Mobility and flexibility coaching in Secunderabad for desk-bound shoulders, stiff hips and painful wrists.", benefits: ["Joint health improvement", "Posture correction", "Injury prevention", "Movement quality"], level: "All Levels", ageGroup: "All ages", outcome: "Better movement, pain-free joints and improved posture", image: "/disciplines/mobility.webp" },
  { id: "beginner-program", title: "Beginner Transformation Program", emoji: "🌱", description: "The perfect starting point for complete beginners with zero fitness experience. Build from ground zero to strong and athletic. The beginner calisthenics program most new members in Hyderabad start with. Zero experience required.", benefits: ["Zero experience needed", "Structured 12-week plan", "Full assessment included", "Gradual progressive loading"], level: "Complete Beginner", ageGroup: "16+ years", outcome: "A solid fitness foundation with visible strength gains", image: "/journey/foundation.webp" },
  { id: "handstand-skills", title: "Handstand & Skill Training", emoji: "🤸", description: "Learn calisthenics skills: handstands, L-sits, front lever progressions, and other impressive bodyweight feats. Handstand classes and skill coaching in Hyderabad, taught in our dedicated skill arena.", benefits: ["Freestanding handstand", "L-sit & tuck planche", "Front lever progressions", "Wrist and shoulder conditioning"], level: "Intermediate to Advanced", ageGroup: "14+ years", outcome: "Master impressive calisthenics skills with controlled technique", image: "/skills/handstand-demo-poster.webp" },
  { id: "personal-coaching", title: "Personal Coaching", emoji: "🎯", description: "One-on-one customized training sessions with our head coach. Personalized plan, direct feedback, rapid results. One-on-one calisthenics coaching in Secunderabad with a certified trainer, from ₹10,000/month.", benefits: ["Fully customized program", "Direct coach supervision", "Fastest results", "Flexible scheduling"], level: "All Levels", ageGroup: "All ages", outcome: "Maximum results with personalized attention and accountability", image: "/coaches/vidya-sagar.webp" },
  { id: "group-training", title: "Group Training", emoji: "👥", description: "Community-driven training sessions. Train with a motivated group, push each other and achieve more together. Group calisthenics training in Bowenpally from ₹3,000/month, in batches capped so every member still gets corrected.", benefits: ["Community motivation", "Cost-effective", "Social fitness environment", "Structured group programming"], level: "All Levels", ageGroup: "All ages", outcome: "Consistent training habits powered by community accountability", image: "/community/events.webp" },
  { id: "pullup-strength", title: "Pull-Up / Dip Strength", emoji: "🔗", description: "Dedicated program to build pull-up and dip strength from zero to advanced. Most beginners achieve their first pull-up in 6-10 weeks. The pull-up program behind most first pull-ups at our Secunderabad gym. See the full plan in our blog.", benefits: ["0 to 10+ pull-ups", "Dip strength development", "Grip and lat strength", "Proven progression system"], level: "Beginner to Intermediate", ageGroup: "14+ years", outcome: "10+ clean pull-ups and strong dip performance", image: "/stories/umang-pullups.webp" },
  { id: "athletic-conditioning", title: "Athletic Conditioning", emoji: "⚡", description: "High-performance conditioning for athletes and fitness enthusiasts who want to push their limits. Athletic conditioning for sportspeople across Hyderabad who need a higher performance ceiling.", benefits: ["VO2 max improvement", "Explosive power", "Sport-specific conditioning", "Elite fitness baseline"], level: "Advanced", ageGroup: "16+ years", outcome: "Elite athletic performance and conditioning", image: "/disciplines/hyrox.webp" },
];

const byId = Object.fromEntries(PROGRAMS_DATA.map((p) => [p.id, p]));

// Twelve programs read as four tracks, not twelve equal cards. Each track
// leads with one wide feature program; the rest sit under it as compact cards
// (a swipe row on phones). `peers` tracks render every program as a feature.
const TRACKS = [
  {
    id: "track-start",
    eyebrow: "Track 01 · Start Here",
    title: ["New To Training?", "Begin Here."],
    sub: "Zero experience is the normal starting point. These programs build the base everything else stands on.",
    ids: ["beginner-program", "adult-calisthenics", "kids-calisthenics"],
  },
  {
    id: "track-strength",
    eyebrow: "Track 02 · Strength & Skills",
    title: ["Build Strength.", "Unlock Skills."],
    sub: "Pulling, pushing and straight-arm strength, then the skills that strength makes possible.",
    ids: ["bodyweight-strength", "pullup-strength", "handstand-skills", "mobility"],
  },
  {
    id: "track-conditioning",
    eyebrow: "Track 03 · Conditioning",
    title: ["Fat Loss, Stamina", "And Performance."],
    sub: "Bodyweight circuits and the performance lane, for people training to get leaner, fitter or faster.",
    ids: ["weight-loss", "functional-fitness", "athletic-conditioning"],
  },
  {
    id: "track-formats",
    eyebrow: "Track 04 · Coaching Formats",
    title: ["Train Your Way.", "Group Or Personal."],
    sub: "Train in a coached group batch or one-on-one with a coach.",
    ids: ["group-training", "personal-coaching"],
    peers: true,
  },
];

const altFor = (program) => `${program.title} at Cali Terrain, Bowenpally`;

function Benefits({ items }) {
  return (
    <ul className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
      {items.map((b) => (
        <li key={b} className="flex items-start gap-2 text-sm text-[#C6D2DF]">
          <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#2E8DFF]" aria-hidden="true" /> {b}
        </li>
      ))}
    </ul>
  );
}

// Wide lead program: the photograph on one side, the full brief on the other.
function FeatureProgram({ program, flip, onBookTrial }) {
  return (
    <motion.article
      id={program.id}
      initial="hidden"
      whileInView="visible"
      viewport={vpOnce}
      variants={reveal}
      className="ct-card scroll-mt-28 overflow-hidden lg:grid lg:grid-cols-5"
    >
      <div className={`lg:col-span-3 ${flip ? "lg:order-2" : ""}`}>
        <MediaSlot
          media={{ img: program.image, label: program.title }}
          alt={altFor(program)}
          scrim="ct-media__scrim--pano"
          className="aspect-[16/10] !border-0 lg:aspect-auto lg:h-full lg:min-h-[440px]"
        />
      </div>
      <div className="flex flex-col p-6 sm:p-8 lg:col-span-2">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#9AA7B6]">
          {program.level} <span className="text-[#2E8DFF]">·</span> Age {program.ageGroup}
        </p>
        <h3 className="ct-display mt-3 text-4xl sm:text-5xl">{program.title}</h3>
        <p className="mt-4 text-sm leading-relaxed text-[#9AA7B6]">{program.description}</p>
        <div className="mt-6">
          <Benefits items={program.benefits} />
        </div>
        <p className="mt-6 border-t border-[#1E2A38] pt-5 text-sm leading-relaxed text-white">
          <span className="mb-1 block text-[11px] font-bold uppercase tracking-widest text-[#9AA7B6]">Where it takes you</span>
          {program.outcome}
        </p>
        <button type="button" onClick={onBookTrial} className="btn-secondary mt-7 text-xs sm:self-start">
          Try It Free <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </motion.article>
  );
}

// Compact program: title on the photograph, the brief beneath, details folded.
function CompactProgram({ program, onBookTrial }) {
  return (
    <motion.article
      id={program.id}
      variants={reveal}
      className="ct-card flex w-[82vw] max-w-[340px] scroll-mt-28 flex-col overflow-hidden sm:w-auto sm:max-w-none"
    >
      <MediaSlot
        media={{ img: program.image, label: program.title, ratio: "3/2" }}
        alt={altFor(program)}
        scrim="ct-media__scrim--full"
        className="!border-0"
      >
        <div>
          <h3 className="font-heading text-2xl leading-none tracking-wide text-white sm:text-3xl">{program.title}</h3>
          <p className="mt-1.5 text-[11px] font-bold uppercase tracking-widest text-[#C6D2DF]">
            {program.level} · Age {program.ageGroup}
          </p>
        </div>
      </MediaSlot>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm leading-relaxed text-[#9AA7B6]">{program.description}</p>
        <details className="group mt-4 border-t border-[#1E2A38]">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-[11px] font-bold uppercase tracking-widest text-white [&::-webkit-details-marker]:hidden">
            What you build
            <Plus className="h-4 w-4 text-[#2E8DFF] transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
          </summary>
          <div className="pb-3">
            <Benefits items={program.benefits} />
            <p className="mt-4 text-sm leading-relaxed text-white">{program.outcome}</p>
          </div>
        </details>
        <button
          type="button"
          onClick={onBookTrial}
          className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start border-t border-transparent text-[11px] font-bold uppercase tracking-widest text-[#2E8DFF] transition-colors hover:text-white"
        >
          Try it free <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.article>
  );
}

export default function Programs({ onBookTrial }) {
  const show3d = useClientValue(
    () => !lowPower() && window.matchMedia("(min-width: 640px)").matches,
    false
  );

  return (
    <div className="relative isolate min-h-screen bg-obsidian pt-24">
      <SEO title="Calisthenics Classes & Training Programs in Hyderabad" description="12 coached programs at Cali Terrain, Bowenpally: adult calisthenics, kids 6–16, the 12-week beginner track, handstand & skills, weight loss and 1-on-1 personal coaching." path="/programs" />
      <PageBackdrop />

      <PageHero
        eyebrow="What We Offer"
        lines={["TRAINING", "PROGRAMS"]}
        ghost="12"
        sub="From complete beginners to advanced calisthenics athletes: a program for every goal and fitness level in Secunderabad."
        backdrop={
          /* 3D particle handstand standing in the open right half of the hero */
          <div className="absolute inset-y-0 right-[3%] hidden w-[44%] max-w-[520px] sm:block" aria-hidden="true">
            {show3d && (
              <Suspense fallback={null}>
                <SilhouetteBackdrop3D className="opacity-70" />
              </Suspense>
            )}
          </div>
        }
      />

      {TRACKS.map((track, t) => {
        const programs = track.ids.map((id) => byId[id]);
        const [lead, ...rest] = track.peers ? [] : programs;
        return (
          <Section key={track.id} id={track.id} className={t % 2 ? "bg-[#0E141C]" : ""}>
            <Header eyebrow={track.eyebrow} lines={track.title} sub={track.sub} />

            {track.peers ? (
              <div className="space-y-6">
                {programs.map((p, i) => (
                  <FeatureProgram key={p.id} program={p} flip={i % 2 === 1} onBookTrial={onBookTrial} />
                ))}
              </div>
            ) : (
              <>
                <FeatureProgram program={lead} flip={t % 2 === 1} onBookTrial={onBookTrial} />
                {/* Phone: one compact card per swipe instead of a tall stack */}
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={vpOnce}
                  variants={stagger}
                  className={`ct-scroll-x -mx-6 mt-6 gap-4 px-6 pb-2 scroll-pl-6 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 ${rest.length > 2 ? "lg:grid-cols-3" : ""}`}
                >
                  {rest.map((p) => (
                    <CompactProgram key={p.id} program={p} onBookTrial={onBookTrial} />
                  ))}
                </motion.div>
              </>
            )}
          </Section>
        );
      })}

      <ClosingCta
        eyebrow="Free Assessment"
        lines={["Not Sure Which", "Program Fits?"]}
        sub="Come in for a free assessment. Our coaches will recommend the best program based on your goals and current fitness."
        cta="Book Free Assessment"
        onBookTrial={onBookTrial}
        track="programs_closing"
      />
    </div>
  );
}
