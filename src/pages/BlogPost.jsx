import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SEO, { articleSchema } from "@/components/SEO";
import PageBackdrop from "@/components/PageBackdrop";
import ClosingCta from "@/components/ClosingCta";
import { BLOG_POSTS } from "@/data/blog";

// Inline markdown: **bold** and [text](/internal-path). Links render as plain
// <a> — every internal route is prerendered, so the load is instant and
// crawlers get a real href to follow.
const inline = (line) =>
  line
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, '<a href="$2">$1</a>');

const html = (text) => ({ __html: inline(text) });

// Light markdown → elements (## / ### / - / 1. / paragraphs). Consecutive list
// lines become ONE real <ul>/<ol>; loose <li>s made every numbered list carry
// on from the previous one ("5." where "1." belonged). Styling lives in
// .prose-dark. scripts/prerender.mjs fails the build on an <li> outside a list.
function renderContent(content) {
  const out = [];
  let list = null; // { ordered, items }
  const flush = () => {
    if (!list) return;
    const Tag = list.ordered ? "ol" : "ul";
    out.push(
      <Tag key={out.length}>
        {list.items.map((item, i) => <li key={i} dangerouslySetInnerHTML={html(item)} />)}
      </Tag>
    );
    list = null;
  };

  for (const raw of content.split("\n")) {
    const line = raw.trim();
    const item = /^(?:-|(\d+)\.) (.*)$/.exec(line);
    if (item) {
      const ordered = item[1] !== undefined;
      if (list && list.ordered !== ordered) flush();
      list ??= { ordered, items: [] };
      list.items.push(item[2]);
      continue;
    }
    if (!line) continue; // blank lines separate blocks; they don't end a list
    flush();
    if (line.startsWith("### ")) out.push(<h3 key={out.length}>{line.slice(4)}</h3>);
    else if (line.startsWith("## ")) out.push(<h2 key={out.length}>{line.slice(3)}</h2>);
    else out.push(<p key={out.length} dangerouslySetInnerHTML={html(line)} />);
  }
  flush();
  return out;
}

const longDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function BlogPost({ onBookTrial }) {
  const { id } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === id || String(p.id) === id);

  if (!post) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-6 pt-24 text-center">
        <SEO title="Article Not Found" noindex />
        <h1 className="ct-display mb-4 text-5xl">Post Not Found</h1>
        <p className="mb-8 text-[#9AA7B6]">This article doesn't exist or may have been removed.</p>
        <Link to="/blog" className="btn-primary text-sm">Back to Blog</Link>
      </div>
    );
  }

  // Two more to read: same category first, then the newest of the rest.
  const related = [
    ...BLOG_POSTS.filter((p) => p.id !== post.id && p.category === post.category),
    ...BLOG_POSTS.filter((p) => p.id !== post.id && p.category !== post.category).reverse(),
  ].slice(0, 2);

  return (
    <div className="relative isolate min-h-screen bg-obsidian pt-24">
      <SEO type="article" title={post.title} description={post.excerpt} path={`/blog/${post.slug}`} image={post.cover_image} schema={[articleSchema(post)]} />
      <PageBackdrop />

      <article className="mx-auto max-w-3xl px-6 pb-20 pt-8">
        <Link to="/blog" className="inline-flex min-h-11 items-center gap-2 text-sm text-[#9AA7B6] transition-colors duration-200 hover:text-white">
          <ArrowLeft className="h-4 w-4" /> All articles
        </Link>

        <header className="mt-6">
          <p className="flex flex-wrap items-center gap-x-2 text-[11px] font-bold uppercase tracking-widest">
            <span className="text-[#2E8DFF]">{post.category}</span>
            <span className="font-medium text-[#9AA7B6]">{post.readingTime}</span>
          </p>
          <h1 className="ct-display mt-4 text-5xl sm:text-6xl">{post.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-[#C6D2DF]">{post.excerpt}</p>
          <p className="mt-6 border-y border-[#1E2A38] py-4 text-sm text-[#9AA7B6]">
            By <span className="text-white">{post.author}</span>
            <span className="mx-2 text-[#2E8DFF]">·</span>
            <time dateTime={post.created_at}>{longDate(post.created_at)}</time>
            {post.updated_at && post.updated_at !== post.created_at && (
              <>
                <span className="mx-2 text-[#2E8DFF]">·</span>
                Updated <time dateTime={post.updated_at}>{longDate(post.updated_at)}</time>
              </>
            )}
          </p>
        </header>

        {post.cover_image && (
          <div className="ct-media mt-8 aspect-[16/9]">
            <img src={post.cover_image} alt="" width="1200" height="675" decoding="async" className="ct-media__img" />
          </div>
        )}

        <div className="prose-dark mt-10">{renderContent(post.content)}</div>
      </article>

      {related.length > 0 && (
        <aside aria-label="More articles" className="border-t border-[#1E2A38] bg-[#0E141C] px-6 py-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="ct-eyebrow">Keep Reading</h2>
            <ul className="mt-6 divide-y divide-[#1E2A38] border-y border-[#1E2A38]">
              {related.map((p) => (
                <li key={p.id}>
                  <Link to={`/blog/${p.slug}`} className="group flex items-center justify-between gap-6 py-5">
                    <span>
                      <span className="block text-[11px] font-bold uppercase tracking-widest text-[#9AA7B6]">{p.category} · {p.readingTime}</span>
                      <span className="mt-1.5 block font-heading text-2xl leading-tight tracking-wide text-white transition-colors duration-200 group-hover:text-[#6FB0FF] sm:text-3xl">{p.title}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-[#2E8DFF] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      )}

      <ClosingCta
        eyebrow="Ready To Start?"
        lines={["Put It", "Into Practice."]}
        sub="Book a free trial session at Cali Terrain, Secunderabad."
        onBookTrial={onBookTrial}
        track="blog_post_closing"
      />
    </div>
  );
}
