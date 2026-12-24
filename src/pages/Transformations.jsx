import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import PageBackdrop from "@/components/PageBackdrop";
import ClosingCta from "@/components/ClosingCta";
import { Header, ProofLines, Section } from "@/components/home/ui";
import { HallBento } from "@/components/home/skills";
import { MemberStories } from "@/components/home/proof";
import { RESULTS } from "@/data/home";

export default function Transformations({ onBookTrial }) {
  return (
    <div className="relative isolate min-h-screen bg-obsidian pt-24">
      <SEO title="Hall of Fame: Member Skill Unlocks & Results" description="Muscle-ups, back levers, first pull-ups and weight-loss stories from real Cali Terrain members in Secunderabad, Hyderabad." path="/transformations" />
      <PageBackdrop />
      <PageHero
        eyebrow="Real Members"
        lines={["HALL OF", "FAME"]}
        ghost="PROOF"
        sub="Every skill here was unlocked on our floor. Muscle-ups, levers, first pull-ups and kilos gone."
      />

      {/* The same verified figures as the homepage, set as one statement */}
      <section className="border-b border-[#1E2A38] bg-[#03070D] px-6 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <ProofLines items={RESULTS.outcomes} className="lg:grid lg:grid-cols-3 lg:gap-10 lg:space-y-0" />
        </div>
      </section>

      <Section id="unlocks">
        <Header
          eyebrow="Latest Unlocks"
          lines={["Skills Unlocked", "On Our Floor."]}
          sub="Muscle-ups and levers held for the first time at our Secunderabad gym. Every clip is a real session, not a showreel."
        />
        <HallBento />
      </Section>

      <Section id="stories" className="bg-[#0E141C]">
        <MemberStories />
      </Section>

      <ClosingCta
        eyebrow="Your Turn"
        lines={["Your Story", "Starts Here."]}
        sub="Every skill on this page started with one trial session."
        onBookTrial={onBookTrial}
        track="hall_of_fame_closing"
      />
    </div>
  );
}
