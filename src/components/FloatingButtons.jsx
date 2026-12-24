import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { WhatsAppIcon as WhatsApp } from "@/components/icons";
import { telLink, waLink } from "@/data/site";
import { trackWhatsApp, trackCall } from "@/lib/analytics";

const WA_LINK = waLink("Hi, I would like to know more about Cali Terrain and book a free trial.");

export default function FloatingButtons({ onBookTrial }) {
  const { pathname } = useLocation();
  const [pastHero, setPastHero] = useState(false);

  // The homepage hero has its own "Book a Free Trial" button, so the phone bar
  // waits until that has scrolled away instead of doubling it on first paint.
  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const barShown = pathname !== "/" || pastHero;

  return (
    <>
      {/* Phone: one sticky action bar (trial · chat · WhatsApp · call). Its
          height is mirrored in --ct-bar (App.css) for the chat window / footer. */}
      <div
        inert={!barShown}
        className={`fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-white/10 bg-[#0B1016]/95 px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:hidden ${
          barShown ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <button
          type="button"
          onClick={onBookTrial}
          data-testid="mobile-bar-book-trial"
          className="flex h-11 min-w-0 flex-1 items-center justify-center gap-2 bg-[#2E8DFF] text-[13px] font-bold uppercase tracking-wider text-white active:bg-[#1F6FE0]"
        >
          Book Free Trial <ArrowRight className="h-4 w-4 shrink-0" />
        </button>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("ct:chat"))}
          aria-label="Quick answers"
          className="grid h-11 w-11 shrink-0 place-items-center border border-[#2E8DFF]/40 bg-[#2E8DFF]/10 text-[#2E8DFF]"
        >
          <MessageCircle className="h-5 w-5" />
        </button>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsApp("mobile_bar")}
          aria-label="Chat on WhatsApp"
          className="grid h-11 w-11 shrink-0 place-items-center border border-[#25D366]/40 bg-[#25D366]/10 text-[#25D366]"
        >
          <WhatsApp className="h-5 w-5" />
        </a>
        <a
          href={telLink()}
          onClick={() => trackCall("mobile_bar")}
          aria-label="Call us"
          className="grid h-11 w-11 shrink-0 place-items-center border border-white/15 bg-[#131B25] text-white"
        >
          <Phone className="h-5 w-5" />
        </a>
      </div>

      {/* Tablet and up: one WhatsApp button, bottom right. The chat launcher
          (ChatBot.jsx) stacks directly above it; call and Instagram live in the
          footer, the Visit strip and the Contact page. */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="floating-whatsapp-btn"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        onClick={() => trackWhatsApp("floating")}
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 hidden h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_20px_rgba(37,211,102,0.35)] transition-transform duration-200 ease-out hover:scale-110 active:scale-95 motion-reduce:transition-none motion-reduce:hover:scale-100 sm:flex"
      >
        <WhatsApp className="h-[22px] w-[22px]" />
      </a>
    </>
  );
}
