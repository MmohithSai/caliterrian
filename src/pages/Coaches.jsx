import { motion } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import PageBackdrop from "@/components/PageBackdrop";
import ClosingCta from "@/components/ClosingCta";
import { Eyebrow, MediaSlot, Section } from "@/components/home/ui";
import { reveal, stagger, vpOnce } from "@/components/home/anim";

const COACHES = [
  {
    name: "Vidya Sagar", role: "Head Coach & Founder",
    bio: "With 9 years of experience in fitness and calisthenics, Coach Vidya Sagar founded Cali Terrain to bring world-class bodyweight training to Secunderabad.",
    specialties: ["Skills Progress Specialist", "Kids Calisthenics", "Beginner Transformations", "Weight Loss"],
    certifications: ["Personal Training Certification", "Special Population Certification", "Kids Fitness Instructor"],
    philosophy: "Calisthenics is not just exercise. It's building a relationship with your own body.",
    experience: "9 Years", members: "500+ Trained",
    image: "/coaches/vidya-sagar.webp",
  },
  {
    name: "Lakpa", role: "Coach & Competitive Athlete",
    bio: "Coach Lakpa is a champion-level calisthenics athlete. A Yodha Race winner in Chennai and All India Finalist, he brings competitive edge to his coaching.",
    specialties: ["Competitive Calisthenics", "Advanced Skill Training", "Strength & Conditioning", "Athletic Performance"],
    certifications: ["Yodha Race Winner, Chennai", "All India Finalist", "Calisthenics Strength Coach"],
    philosophy: "Strength, discipline, results. The bar doesn't care about your excuses. Show up and put in the work.",
    experience: "5+ Years", members: "300+ Trained",
    image: "/coaches/lakpa.webp",
  },
  {
    name: "Ritvik", role: "Strength & Skills Coach",
    bio: "Coach Ritvik works with beginners and intermediate members on the fundamentals: pull-ups, dips, push-ups, handstands and clean movement, with a steady focus on form and progression.",
    specialties: ["Beginner Strength", "Skills & Progressions", "Group Batch Coaching", "Form & Technique"],
    certifications: ["Calisthenics Coaching Certification", "Movement Assessment & Programming"],
    philosophy: "Own the basics first. Everything advanced is just the basics, done better.",
    experience: "3+ Years", members: "150+ Trained",
    image: "/coaches/ritvik.webp",
  },
];

const initials = (name) => name.split(" ").map((w) => w[0]).join("");

function Spec({ label, children }) {
  return (
    <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
      <dt className="text-[11px] font-bold uppercase tracking-widest text-[#9AA7B6]">{label}</dt>
      <dd className="text-sm leading-relaxed text-white">{children}</dd>
    </div>
  );
}

export default function Coaches({ onBookTrial }) {
  return (
    <div className="relative isolate min-h-screen bg-obsidian pt-24">
      <SEO title="Calisthenics Coaches in Hyderabad" description="Meet the Cali Terrain coaching team in Bowenpally, Secunderabad: national-level athletes with 9+ years of experience and 500+ members trained." path="/coaches" />
      <PageBackdrop />
      <PageHero
        eyebrow="The Team"
        lines={["MEET THE", "COACHES"]}
        ghost="COACH"
        sub="Expert bodyweight training coaches dedicated to transforming your fitness journey."
      />

      {COACHES.map((coach, i) => (
        <Section key={coach.name} className={i % 2 ? "bg-[#0E141C]" : ""}>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Portrait: experience is captioned on the photograph, inside the frame */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={vpOnce}
              variants={reveal}
              className={i % 2 ? "lg:order-2" : ""}
            >
              <MediaSlot
                media={{ img: coach.image, monogram: initials(coach.name), label: "Coach portrait", ratio: "4/5" }}
                alt={`${coach.name}, ${coach.role} at Cali Terrain`}
                scrim="ct-media__scrim--pano"
                imgClassName="object-top"
                showLabel={false}
              >
                <div>
                  <p className="font-heading text-3xl leading-none text-white">{coach.experience}</p>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-widest text-[#C6D2DF]">Coaching Experience</p>
                </div>
              </MediaSlot>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={vpOnce}
              variants={stagger}
              className={i % 2 ? "lg:order-1" : ""}
            >
              <Eyebrow>Coach 0{i + 1}</Eyebrow>
              <motion.h2 variants={reveal} className="ct-display mt-4 text-5xl sm:text-6xl lg:text-7xl">
                {coach.name}
              </motion.h2>
              <motion.p variants={reveal} className="mt-3 text-sm font-bold uppercase tracking-widest text-[#2E8DFF]">
                {coach.role}
              </motion.p>
              <motion.p variants={reveal} className="ct-sub mt-6 text-base">
                {coach.bio}
              </motion.p>

              <motion.dl variants={reveal} className="mt-8 divide-y divide-[#1E2A38] border-y border-[#1E2A38]">
                <Spec label="Members">{coach.members}</Spec>
                <Spec label="Specialties">{coach.specialties.join(" · ")}</Spec>
                <Spec label="Credentials">{coach.certifications.join(" · ")}</Spec>
              </motion.dl>

              <motion.blockquote variants={reveal} className="mt-8 flex gap-3">
                <Quote className="mt-1 h-5 w-5 shrink-0 text-[#2E8DFF]" aria-hidden="true" />
                <p className="text-lg italic leading-relaxed text-white">{coach.philosophy}</p>
              </motion.blockquote>

              <motion.button variants={reveal} type="button" onClick={onBookTrial} className="btn-secondary mt-8 text-xs">
                Train With {coach.name.split(" ")[0]} <ArrowRight className="h-4 w-4" />
              </motion.button>
            </motion.div>
          </div>
        </Section>
      ))}

      <ClosingCta
        eyebrow="Train With Us"
        lines={["Meet Them", "On The Floor."]}
        sub="Your free trial includes a facility tour, a movement assessment with a coach and a full training session."
        onBookTrial={onBookTrial}
        track="coaches_closing"
      />
    </div>
  );
}
