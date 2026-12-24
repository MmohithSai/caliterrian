import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import PageBackdrop from "@/components/PageBackdrop";
import ClosingCta from "@/components/ClosingCta";
import { reveal, stagger } from "@/components/home/anim";
import { BLOG_POSTS } from "@/data/blog";

// Only categories that actually have posts, in first-seen order.
const CATEGORIES = ["All", ...new Set(BLOG_POSTS.map((p) => p.category))];

const monthYear = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { month: "short", year: "numeric", timeZone: "UTC" });

const CHIP = "min-h-11 border px-4 text-xs font-bold uppercase tracking-widest transition-colors duration-200";

function Meta({ post }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 text-[11px] font-bold uppercase tracking-widest">
      <span className="text-[#2E8DFF]">{post.category}</span>
      <span className="font-medium text-[#9AA7B6]">
        {monthYear(post.created_at)} · {post.readingTime}
      </span>
    </p>
  );
}

function Cover({ post, className = "" }) {
  return (
    <div className={`ct-media !border-0 ${className}`}>
      <img
        src={post.cover_image}
        alt=""
        loading="lazy"
        decoding="async"
        width="1200"
        height="675"
        className="ct-media__img ct-media__img--zoom"
      />
    </div>
  );
}

export default function Blog({ onBookTrial }) {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === filter);
  const [lead, ...rest] = shown;

  return (
    <div className="relative isolate min-h-screen bg-obsidian pt-24">
      <SEO title="Calisthenics Blog: Guides & Training Tips" description="Calisthenics guides from the Cali Terrain coaching team in Secunderabad: beginner programs, pull-up plans, kids fitness, and what classes in Hyderabad cost." path="/blog" />
      <PageBackdrop />
      <PageHero
        eyebrow="Knowledge Hub"
        lines={["FITNESS", "BLOG"]}
        ghost="READ"
        sub="Calisthenics guides, training tips and fitness education from the Cali Terrain team."
      />

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-12">
        <div role="group" aria-label="Filter articles" className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={filter === cat}
              onClick={() => setFilter(cat)}
              className={`${CHIP} ${
                filter === cat
                  ? "border-[#2E8DFF] bg-[#2E8DFF]/15 text-white"
                  : "border-white/20 text-[#9AA7B6] hover:border-[#2E8DFF]/60 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Keyed by the filter, so a new set always mounts and animates in. */}
        <motion.div key={filter} initial="hidden" animate="visible" variants={stagger} className="mt-10">
          {/* Lead article: wide, image beside the copy */}
          <motion.div variants={reveal}>
            <Link to={`/blog/${lead.slug}`} className="ct-card group block overflow-hidden lg:grid lg:grid-cols-2">
              <Cover post={lead} className="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]" />
              <div className="flex flex-col justify-center p-6 sm:p-10">
                <Meta post={lead} />
                <h2 className="ct-display mt-4 text-4xl transition-colors duration-200 group-hover:text-[#6FB0FF] sm:text-5xl">{lead.title}</h2>
                <p className="mt-4 text-base leading-relaxed text-[#9AA7B6]">{lead.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#2E8DFF]">
                  Read Article <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </motion.div>

          {rest.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <motion.div key={post.id} variants={reveal}>
                  <Link to={`/blog/${post.slug}`} className="ct-card group flex h-full flex-col overflow-hidden">
                    <Cover post={post} className="aspect-[16/9]" />
                    <div className="flex flex-1 flex-col p-6">
                      <Meta post={post} />
                      <h2 className="mt-3 font-heading text-2xl leading-tight tracking-wide text-white transition-colors duration-200 group-hover:text-[#6FB0FF]">{post.title}</h2>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#9AA7B6]">{post.excerpt}</p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-bold uppercase tracking-widest text-[#2E8DFF]">
                        Read Article <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      <ClosingCta
        eyebrow="Off The Page"
        lines={["Reading Is Good.", "Training Is Better."]}
        sub="Book a free trial and put the theory on the bar, with a coach watching your form."
        onBookTrial={onBookTrial}
        track="blog_closing"
      />
    </div>
  );
}
