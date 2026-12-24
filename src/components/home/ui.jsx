// Shared primitives for the 2026 redesign — image-first. Used by the homepage
// sections and by every inner page.
import { useEffect, useId, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ChevronDown, ImageIcon, MapPin } from "lucide-react";
import { reveal, stagger, vpOnce } from "./anim";
import { coarsePointer, lowPower, useClientValue } from "@/lib/device";
import { NAP } from "@/data/site";

// ── Hyphenated words ("Pull-Up") must not split across lines in display type ─
export function NoBreak({ children }) {
  return String(children)
    .split(/(\S+-\S+)/)
    .map((t, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{t}</span> : t));
}

// ── Proof lines ───────────────────────────────────────────────────────────
// Verified figures set as display type, one claim per line, so proof reads as
// a statement instead of a row of metric tiles.
export function ProofLines({ items, className = "" }) {
  return (
    <motion.ul
      initial="hidden"
      whileInView="visible"
      viewport={vpOnce}
      variants={stagger}
      className={`ct-display space-y-3 text-4xl sm:text-5xl ${className}`}
    >
      {items.map((s) => (
        <motion.li key={s.label} variants={reveal}>
          <span className="accent tnum">{s.value}</span> {s.label}
        </motion.li>
      ))}
    </motion.ul>
  );
}

// ── Section shell: consistent rhythm + anchor id ──────────────────────────
export function Section({ id, className = "", children, bleading = true }) {
  return (
    <section id={id} className={`relative scroll-mt-24 px-6 ${bleading ? "py-20 sm:py-28" : "py-12"} ${className}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

// ── Chip strip: tappable picker that stands in for the 3D widgets on phones ─
// Bleeds to the section edges and snap-scrolls sideways (.ct-scroll-x).
export function ChipStrip({ label, className = "", children }) {
  return (
    // min-w-0: as a grid/flex item the strip must not widen its column to fit every chip
    <div className={`-mx-6 min-w-0 ${className}`}>
      <div role="group" aria-label={label} className="ct-scroll-x gap-2 px-6 pb-1 scroll-pl-6">
        {children}
      </div>
    </div>
  );
}
export function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex h-11 items-center gap-2 whitespace-nowrap border px-4 text-xs font-bold uppercase tracking-wider transition-colors ${
        active ? "border-[#2E8DFF] bg-[#2E8DFF]/15 text-white" : "border-[#1E2A38] bg-[#0B1016] text-[#9AA7B6]"
      }`}
    >
      {children}
    </button>
  );
}

// ── Eyebrow (blue, ticked) ────────────────────────────────────────────────
export function Eyebrow({ children, center = false, light = false }) {
  return (
    <motion.p variants={reveal} className={`ct-eyebrow ${center ? "ct-eyebrow--center justify-center" : ""} ${light ? "ct-eyebrow--light" : ""}`}>
      {children}
    </motion.p>
  );
}

// ── Two-tone display heading ──────────────────────────────────────────────
export function Heading({ lines, accent, as = "h2", center = false, size = "text-4xl sm:text-5xl lg:text-6xl", className = "" }) {
  const arr = Array.isArray(lines) ? lines : [lines];
  const accentIdx = accent ?? arr.length - 1;
  const Tag = motion[as];
  return (
    <Tag variants={reveal} className={`ct-display ${size} ${center ? "text-center" : ""} ${className}`}>
      {arr.map((line, i) => (
        <span key={i} className="block">
          <span className={i === accentIdx ? "accent" : undefined}><NoBreak>{line}</NoBreak></span>
        </span>
      ))}
    </Tag>
  );
}

// ── FAQ accordion (homepage FAQ + pricing fees FAQ) ───────────────────────
export function FaqList({ items }) {
  const [open, setOpen] = useState(0);
  const uid = useId();
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={vpOnce}
      variants={stagger}
      className="mx-auto max-w-3xl space-y-3"
    >
      {items.map((item, i) => (
        <motion.div key={item.q} variants={reveal} className="faq-panel border border-[#1E2A38] bg-[#131B25]">
          <h3>
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
              aria-controls={`${uid}-${i}`}
              className="flex min-h-14 w-full items-center justify-between gap-4 px-6 py-4 text-left"
            >
              <span className="text-sm font-medium text-white">{item.q}</span>
              <ChevronDown className={`h-4 w-4 shrink-0 text-[#2E8DFF] transition-transform duration-200 ${open === i ? "rotate-180" : ""}`} />
            </button>
          </h3>
          <div id={`${uid}-${i}`} className={`faq-answer ${open === i ? "is-open" : ""}`}>
            <div>
              <p className="px-6 pb-4 text-sm leading-relaxed text-[#9AA7B6]">{item.a}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

// ── Google Maps embed (Visit strip + Contact page) ────────────────────────
// The embed is ~250 KB of third-party JS, so it stays unmounted until the slot
// is close to the viewport. On phones and tablets it runs in the page's own
// process and froze scrolling for up to a second, so there it loads on a tap.
export function MapEmbed({ className = "" }) {
  const ref = useRef(null);
  const near = useInView(ref, { once: true, margin: "300px 0px" });
  const touch = useClientValue(coarsePointer, true);
  const [tapped, setTapped] = useState(false);
  const show = tapped || (near && !touch);

  return (
    <div ref={ref} className={`min-h-80 overflow-hidden border border-[#1E2A38] ${className}`}>
      {show ? (
        <iframe
          src={NAP.mapEmbed}
          title={`Map to ${NAP.name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full min-h-80 w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setTapped(true)}
          className="flex h-full min-h-80 w-full flex-col items-center justify-center gap-3 bg-[#0E141C] text-[11px] uppercase tracking-[0.3em] text-white/70"
        >
          <MapPin className="h-6 w-6 text-[#2E8DFF]" aria-hidden="true" />
          Load map
        </button>
      )}
    </div>
  );
}

// ── Section header (eyebrow + heading + optional sub) ──────────────────────
export function Header({ eyebrow, lines, accent, sub, center = false, maxSub = "max-w-2xl" }) {
  return (
    <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={vpOnce} className={`mb-12 ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow center={center}>{eyebrow}</Eyebrow>}
      <Heading lines={lines} accent={accent} center={center} className="mt-4" />
      {sub && (
        <motion.p variants={reveal} className={`ct-sub mt-5 text-base leading-relaxed ${center ? `mx-auto ${maxSub}` : maxSub}`}>
          {sub}
        </motion.p>
      )}
    </motion.div>
  );
}

// ── Image-first media slot ────────────────────────────────────────────────
// Renders a real <video> background, a real <img>, or a *cinematic* animated
// placeholder (moving blue light + grid) so empty slots already feel like
// video/photography rather than empty boxes. Supports hover zoom, scroll
// parallax, a gradient scrim, and content overlaid on top of the imagery.
export function MediaSlot({
  media,
  img,
  video,
  videoWebm,
  className = "",
  overlay = true,
  zoom = true,
  parallax = false,
  scrim = "",
  grade = false,
  imgClassName = "",
  align = "items-end",
  showLabel = true,
  alt = "",
  children,
}) {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const imageSrc = img || media?.img;
  const videoSrc = video || media?.video;
  const style = media?.ratio ? { aspectRatio: media.ratio.replace("/", " / ") } : undefined;
  // A path can be set long before the file lands in /public (e.g. a new coach).
  // Track the 404 so the slot falls back to the cinematic placeholder instead
  // of showing a broken-image glyph.
  const [imgFailed, setImgFailed] = useState(false);
  const hasAsset = Boolean((imageSrc && !imgFailed) || videoSrc);

  // React doesn't reliably set the `muted` *attribute* on <video>, so Chrome's
  // autoplay gate can block muted-autoplay and the element just sits on its
  // (dark) poster. Force the property and kick off play() once mounted.
  // `preload="none"` + no autoPlay attribute means the clip costs zero bytes
  // until this effect asks for it — which only happens once the slot is near
  // the viewport and the device isn't on reduced motion / save-data / low RAM.
  // (Before this, a below-the-fold story video pulled 1.6 MB on every homepage
  // load, whatever the device.)
  // Off-screen clips pause, so a phone never decodes more videos than it shows.
  const near = useInView(ref, { once: true, margin: "300px 0px" });
  const onScreen = useInView(ref);
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !near || lowPower()) return;
    v.muted = true;
    v.defaultMuted = true;
    v.preload = "auto";
    v.load();
  }, [videoSrc, videoWebm, near]);
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !near || lowPower()) return;
    if (!onScreen) return void v.pause();
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }, [videoSrc, videoWebm, near, onScreen]);

  // Probe the image independently of the <img> node when a monogram fallback is
  // declared. The node can 404 before hydration attaches onError (prerendered
  // pages), which would otherwise leave a permanently blank frame for an asset
  // that simply hasn't been added yet. Skipped for lazy media without a fallback
  // so offscreen images are still never fetched early.
  useEffect(() => {
    if (!imageSrc || !media?.monogram) return;
    const probe = new Image();
    probe.onerror = () => setImgFailed(true);
    probe.onload = () => setImgFailed(false);
    probe.src = imageSrc;
    return () => {
      probe.onerror = null;
      probe.onload = null;
    };
  }, [imageSrc, media?.monogram]);
  const Layer = parallax ? motion.div : "div";
  const layerProps = parallax ? { style: { y } } : {};

  return (
    <div ref={ref} className={`ct-media group/media ${hasAsset ? "" : "ct-media--placeholder"} ${className}`} style={style}>
      <Layer {...layerProps} className={`ct-media__layer ${parallax ? "ct-media__layer--parallax" : ""}`}>
        {videoSrc ? (
          <video ref={videoRef} className={`ct-media__img ${zoom ? "ct-media__img--zoom" : ""} ${imgClassName}`} muted loop playsInline preload="none" poster={imageSrc}>
            {/* H.264 MP4 first — universally hardware-decodable, most reliable
                first paint. WebM offered second for browsers that prefer it. */}
            <source src={videoSrc} type="video/mp4" />
            {videoWebm && <source src={videoWebm} type="video/webm" />}
          </video>
        ) : imageSrc && !imgFailed ? (
          <img src={imageSrc} alt={alt} loading="lazy" decoding="async" onError={() => setImgFailed(true)} className={`ct-media__img ${zoom ? "ct-media__img--zoom" : ""} ${imgClassName}`} />
        ) : (
          <span className="ct-media__grid" aria-hidden="true" />
        )}
      </Layer>

      {/* Cinematic color grade: teal shadows · warm highlights · premium overlay */}
      {grade && hasAsset && <span className="ct-media__grade" aria-hidden="true" />}

      {!hasAsset && media?.monogram && (
        <span className="ct-media__mono" aria-hidden="true">{media.monogram}</span>
      )}

      {!hasAsset && showLabel && (
        <span className="ct-media__ph">
          <ImageIcon className="h-5 w-5 text-[#2E8DFF]/70" aria-hidden="true" />
          {media?.label && <span className="tag">{media.label}</span>}
          {media?.hint && <span className="hint">{media.hint}</span>}
        </span>
      )}

      {overlay && (hasAsset || children) && <span className={`ct-media__scrim ${scrim}`} aria-hidden="true" />}
      {children && <div className={`ct-media__content ${align}`}>{children}</div>}
    </div>
  );
}
