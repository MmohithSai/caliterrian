import { ChevronRight, Award, Users, Star } from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import DotGrid from "@/components/reactbits/DotGrid";
import PageBackdrop from "@/components/PageBackdrop";
import { useScrollReveal } from "@/lib/useScrollReveal";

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

export default function Coaches({ onBookTrial }) {
  useScrollReveal();
  return (
    <div className="relative isolate pt-24 min-h-screen bg-obsidian">
      <SEO title="Calisthenics Coaches in Hyderabad" description="Meet the Cali Terrain coaching team in Bowenpally, Secunderabad: national-level athletes with 9+ years of experience and 500+ members trained." path="/coaches" />
      <PageBackdrop />
      <PageHero
        eyebrow="The Team"
        lines={["MEET THE", "COACHES"]}
        ghost="COACH"
        sub="Expert bodyweight training coaches dedicated to transforming your fitness journey."
      />
      <div className="max-w-7xl mx-auto px-6 py-20 space-y-20">
        {COACHES.map((coach, i) => (
          <div key={i} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start scroll-fade">
            <div className={`relative ${i % 2 === 1 ? "lg:order-2" : ""}`}>
              <div className="group relative aspect-[4/5] overflow-hidden bg-[#131B25]">
                {/* Initials sit behind the photo so a missing portrait still reads */}
                <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                  <span className="font-heading text-6xl text-white/10">{coach.name.replace("Coach ", "").split(" ").map((w) => w[0]).join("")}</span>
                </div>
                <img src={coach.image} alt={coach.name} className="relative w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100" onError={(e) => { e.target.style.opacity = "0"; }} />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#2E8DFF] p-4 hidden md:block">
                <p className="font-heading text-xl text-white">{coach.experience}</p>
                <p className="text-white/70 text-xs uppercase tracking-widest">Experience</p>
              </div>
            </div>
            <div className={i % 2 === 1 ? "lg:order-1" : ""}>
              <p className="section-tag mb-2">Coach {i + 1}</p>
              <h2 className="font-heading text-4xl text-white tracking-wide mb-1">{coach.name}</h2>
              <p className="text-[#2E8DFF] font-bold text-sm uppercase tracking-widest mb-6">{coach.role}</p>
              <p className="text-[#9AA7B6] text-base leading-relaxed mb-8">{coach.bio}</p>
              <div className="grid grid-cols-1 gap-4 mb-8 min-[420px]:grid-cols-2">
                <div className="bg-[#131B25] border border-white/5 p-4 text-center">
                  <Award className="w-5 h-5 text-[#2E8DFF] mx-auto mb-2" />
                  <p className="font-heading text-xl text-white">{coach.experience}</p>
                  <p className="text-[#8A99AB] text-xs uppercase tracking-wider">Experience</p>
                </div>
                <div className="bg-[#131B25] border border-white/5 p-4 text-center">
                  <Users className="w-5 h-5 text-[#2E8DFF] mx-auto mb-2" />
                  <p className="font-heading text-xl text-white">{coach.members}</p>
                  <p className="text-[#8A99AB] text-xs uppercase tracking-wider">Impact</p>
                </div>
              </div>
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#8A99AB] mb-3">Specialties</p>
                <div className="flex flex-wrap gap-2">
                  {coach.specialties.map((s, j) => (<span key={j} className="bg-[#2E8DFF]/10 border border-[#2E8DFF]/30 text-[#2E8DFF] text-xs font-bold uppercase tracking-wider px-3 py-1">{s}</span>))}
                </div>
              </div>
              <div className="mb-8">
                <p className="text-xs font-bold uppercase tracking-widest text-[#8A99AB] mb-3">Certifications</p>
                <div className="space-y-2">
                  {coach.certifications.map((c, j) => (<div key={j} className="flex items-center gap-2 text-sm text-[#9AA7B6]"><Star className="w-3 h-3 text-[#2E8DFF] flex-shrink-0" /> {c}</div>))}
                </div>
              </div>
              <blockquote className="relative bg-[#2E8DFF]/[0.06] border border-[#2E8DFF]/20 px-5 pt-7 pb-5 mb-8">
                <span aria-hidden="true" className="absolute top-1 left-4 font-heading text-4xl text-[#2E8DFF] leading-none select-none">"</span>
                <p className="text-[#C9D5E3] text-sm italic leading-relaxed">{coach.philosophy}</p>
              </blockquote>
              <button onClick={onBookTrial} className="btn-primary text-sm">Train with this Coach <ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
      <div className="relative overflow-hidden bg-[#0E141C] border-y border-white/5 py-20 px-6">
        {/* React Bits DotGrid: interactive blueprint dots behind the closing band */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <DotGrid dotSize={3} gap={28} baseColor="#1A2534" activeColor="#2E8DFF" proximity={140} />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl text-white mb-10 text-center scroll-fade">WHY TRAIN WITH OUR COACHES</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[{ icon: Users, title: "Beginner-Friendly", desc: "Patient, progressive coaching for complete beginners." }, { icon: Award, title: "Calisthenics Specialists", desc: "Coaches who specialize exclusively in bodyweight training." }, { icon: Star, title: "Proven Results", desc: "Hundreds of members transformed. Real results." }].map(({ icon: Icon, title, desc }, i) => (
              <div key={i} className="bg-[#131B25] border border-white/5 p-6 scroll-fade card-glow" style={{ transitionDelay: `${i * 0.1}s` }}>
                <Icon className="w-6 h-6 text-[#2E8DFF] mb-4" />
                <h3 className="font-heading text-xl text-white tracking-wide mb-2">{title}</h3>
                <p className="text-[#8A99AB] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
