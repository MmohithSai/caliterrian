import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import PageBackdrop from "@/components/PageBackdrop";
import ClosingCta from "@/components/ClosingCta";
import Modal from "@/components/ui/Modal";
import { reveal } from "@/components/home/anim";

// Tighter than the shared 80ms stagger: up to 27 tiles arrive together.
const cascade = { hidden: {}, visible: { transition: { staggerChildren: 0.03 } } };

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "facility", label: "Facility" },
  { id: "members", label: "Members" },
  { id: "skills", label: "Skills" },
  { id: "training", label: "Training" },
  { id: "group", label: "Group" },
  { id: "workshop", label: "Workshop" },
];

// Facility stills are frames from our own walkthrough footage (gym assets/);
// member shots are the real Hall of Fame clips' posters.
const GALLERY = [
  { id: 1,  url: "/gallery/rig-and-mats.webp",     caption: "Main Rig & Crash Mats",           category: "facility" },
  { id: 2,  url: "/hall-of-fame/umang-back-lever.webp", caption: "Umang: Back Lever Unlocked", category: "members" },
  { id: 3,  url: "/gallery/strength-floor.webp",   caption: "Strength Floor & Rings",          category: "facility" },
  { id: 4,  url: "/hall-of-fame/probin-muscle-up.webp", caption: "Probin: Muscle-Up Unlocked",  category: "members" },
  { id: 5,  url: "/gallery/turf-lane.webp",        caption: "Turf Lane: Sled & Rope Work",     category: "facility" },
  { id: 6,  url: "/gallery/overhead-floor.webp",   caption: "Bars, Turf & Mats From Above",    category: "facility" },
  { id: 7,  url: "/stories/prerana-weightloss.webp", caption: "Prerana: 10 kg Down",           category: "members" },
  { id: 8,  url: "/gallery/plates-and-rig.webp",   caption: "Rings, Plates & Air Bikes",       category: "facility" },
  { id: 9,  url: "/gallery/bar-zone.webp",         caption: "Bar Zone & Wall Ladder",          category: "facility" },
  { id: 10, url: "/stories/umang-pullups.webp",    caption: "Umang: 4 to 15+ Pull-Ups",        category: "members" },
  { id: 11, url: "/gallery/racks-by-windows.webp", caption: "Power Racks by the Windows",      category: "facility" },
  { id: 12, url: "/gallery/rig-and-fan.webp",      caption: "Pull-Up Rig & Boxes",             category: "facility" },
  { id: 13, url: "/stories/advika-skating.webp",   caption: "Advika: National Medalist",       category: "members" },
  { id: 14, url: "/disciplines/calisthenics.webp", caption: "Calisthenics Training Session",   category: "training" },
  { id: 15, url: "/community/events.webp",         caption: "Group Community Workout",         category: "group" },
  { id: 16, url: "/skills/handstand-demo-poster.webp", caption: "Handstand Practice & Alignment", category: "skills" },
  { id: 17, url: "/disciplines/strength.webp",     caption: "Heavy Strength Training",         category: "training" },
  { id: 18, url: "/journey/foundation.webp",       caption: "Beginner Movement Session",       category: "training" },
  { id: 19, url: "/disciplines/mobility.webp",     caption: "Joint Mobility & Active Recovery", category: "training" },
  { id: 20, url: "/disciplines/functional.webp",   caption: "Functional Fitness Circuit",      category: "group" },
  { id: 21, url: "/coaches/vidya-sagar.webp",      caption: "1-on-1 Personal Coaching",        category: "training" },
  { id: 22, url: "/facility/panorama.webp",        caption: "Facility Panorama & Rig",         category: "facility" },
  { id: 23, url: "/community/workshops.webp",      caption: "Pull-Up Clinic & Workshop Day",   category: "workshop" },
  { id: 24, url: "/disciplines/freestyle.webp",    caption: "Freestyle Bar Flow",              category: "skills" },
  { id: 25, url: "/disciplines/gymnastics.webp",   caption: "Gymnastics Rings Support",        category: "skills" },
  { id: 26, url: "/disciplines/hyrox.webp",        caption: "HYROX Sled Push Conditioning",    category: "training" },
  { id: 27, url: "/community/meetups.webp",        caption: "Community Meetup & Bonding",      category: "group" },
];

const CHIP = "min-h-11 border px-4 text-xs font-bold uppercase tracking-widest transition-colors duration-200";

// Lightbox on the shared Modal: Esc and click-away close, arrows step.
function Lightbox({ items, index, onStep, onClose }) {
  const item = items[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onStep]);

  const NAV = "grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-[#05080D]/70 text-white transition-colors hover:border-[#2E8DFF] hover:text-[#2E8DFF]";

  return (
    <Modal onClose={onClose} label={item.caption} panelClassName="w-full max-w-5xl">
      <button type="button" onClick={onClose} aria-label="Close" className={`${NAV} absolute right-2 top-2 z-10`}>
        <X className="h-5 w-5" />
      </button>
      <img
        key={item.id}
        src={item.url}
        alt={item.caption}
        className="ct-gallery-rise mx-auto max-h-[calc(100dvh-9rem)] w-auto max-w-full object-contain"
      />
      <div className="mt-4 flex items-center justify-between gap-4">
        <button type="button" onClick={() => onStep(-1)} aria-label="Previous photo" className={NAV}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <p className="text-center text-sm text-[#C6D2DF]" aria-live="polite">
          {item.caption}
          <span className="tnum mt-1 block text-xs text-[#9AA7B6]">{index + 1} / {items.length}</span>
        </p>
        <button type="button" onClick={() => onStep(1)} aria-label="Next photo" className={NAV}>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </Modal>
  );
}

export default function Gallery({ onBookTrial }) {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null); // index into `shown`
  const shown = filter === "all" ? GALLERY : GALLERY.filter((i) => i.category === filter);
  const step = (d) => setOpen((i) => (i + d + shown.length) % shown.length);

  return (
    <div className="relative isolate min-h-screen bg-obsidian pt-24">
      <SEO title="Calisthenics Gym Photos in Bowenpally, Secunderabad" description="Inside Cali Terrain: the 10-zone indoor calisthenics facility in Bowenpally: rig, rings, skill arena, kids batches and coached group sessions." path="/gallery" />
      <PageBackdrop />
      <PageHero
        eyebrow="Visual Stories"
        lines={[{ text: "GALLERY", accent: false }]}
        ghost="CT"
        sub="Training sessions, skills, kids batches and community moments from Cali Terrain."
      />

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-12">
        <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={filter === cat.id}
              onClick={() => setFilter(cat.id)}
              className={`${CHIP} ${
                filter === cat.id
                  ? "border-[#2E8DFF] bg-[#2E8DFF]/15 text-white"
                  : "border-white/20 text-[#9AA7B6] hover:border-[#2E8DFF]/60 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <h2 className="mb-6 mt-10 font-heading text-2xl tracking-wide text-white sm:text-3xl">
          {filter === "all" ? "Inside the Cali Terrain facility" : `${CATEGORIES.find((c) => c.id === filter).label} photos`}
          <span className="ml-3 font-body text-sm font-normal text-[#9AA7B6]">Bowenpally, Secunderabad</span>
        </h2>

        {/* Mosaic: every fifth photo is a 2×2 feature, alternating sides; `dense`
            lets the four small tiles after it fill the other half. Keyed by the
            filter, so a new set always mounts and animates in. */}
        <motion.ul
          key={filter}
          initial="hidden"
          animate="visible"
          variants={cascade}
          className="grid grid-flow-row-dense grid-cols-2 gap-3 md:grid-cols-4"
        >
          {shown.map((img, i) => {
            const feature = i % 5 === 0;
            return (
              <motion.li
                key={img.id}
                variants={reveal}
                className={feature ? `col-span-2 row-span-2 ${Math.floor(i / 5) % 2 ? "md:col-start-3" : ""}` : ""}
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`View photo: ${img.caption}`}
                  className="ct-media group block aspect-square w-full text-left"
                >
                  <img
                    src={img.url}
                    alt={`${img.caption}: calisthenics gym in Bowenpally, Secunderabad`}
                    loading="lazy"
                    decoding="async"
                    width="600"
                    height="600"
                    className="ct-media__img ct-media__img--zoom"
                  />
                  <span className="ct-media__scrim" aria-hidden="true" />
                  <span className={`absolute inset-x-0 bottom-0 z-[3] p-3 font-medium text-white ${feature ? "text-sm sm:p-4 sm:text-base" : "text-xs"}`}>
                    {img.caption}
                  </span>
                </button>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>

      {open !== null && <Lightbox items={shown} index={open} onStep={step} onClose={() => setOpen(null)} />}

      <ClosingCta
        eyebrow="Visit Us"
        lines={["See It", "In Person."]}
        sub="Photos only go so far. Book a free trial and walk the floor with a coach."
        onBookTrial={onBookTrial}
        track="gallery_closing"
      />
    </div>
  );
}
