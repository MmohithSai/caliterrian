import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, ChevronRight } from "lucide-react";
import { BATCHES, COACH_NAMES, HOURS, NAP } from "@/data/site";

const QUICK_OPTIONS = [
  { label: "Book Free Trial", value: "I want to book a free trial session" },
  { label: "Adult Programs", value: "Tell me about adult calisthenics programs" },
  { label: "Kids Programs", value: "Tell me about kids calisthenics classes" },
  { label: "Weight Loss", value: "How can I lose weight with calisthenics?" },
  { label: "Location & Timing", value: "What are the timings and location?" },
  { label: "Speak to Coach", value: "I'd like to speak to a coach directly" },
];

const COACHES = `${COACH_NAMES.slice(0, -1).join(", ")} & ${COACH_NAMES.at(-1)}`;
const MORNING_STARTS = BATCHES.morning.map((b) => b.split(":")[0]).join(", ");

// Canned replies matched by keyword (no AI, no network). Contact facts come
// from site.js so they can't drift from the rest of the site.
const BOT_RESPONSES = {
  trial: `Great choice! Tap "Book Free Trial" on this page, call us on ${NAP.phoneDisplay} or message us on WhatsApp. We'd love to have you.`,
  adult: "Our Adult Calisthenics program covers pull-ups, dips, push-ups, core control and full-body strength. Suitable for all levels, 16+ years. Sessions run morning and evening.",
  kids: "Kids Calisthenics at Cali Terrain is for ages 6-16. We focus on coordination, confidence, discipline and athletic development through fun bodyweight training. The 5:00-6:00 PM batch is exclusively for kids.",
  weight: "Our Weight Loss Program combines bodyweight conditioning, circuit training and progressive overload, with nutrition guidance included.",
  timing: `We're at ${NAP.addressLines.join(" ")}\n\nOne-hour batches, ${HOURS.days}:\nMorning: ${HOURS.morning} (${MORNING_STARTS} AM)\nEvening: ${HOURS.evening} (5-6 PM is kids only)\n\nCoaches: ${COACHES}\nCall: ${NAP.phoneDisplay}`,
  coach: `Our coaching team is Vidya Sagar (Head Coach & Founder), Lakpa (Coach & Competitive Athlete) and Ritvik (Strength & Skills Coach). You can reach Coach Vidya Sagar directly on WhatsApp: ${NAP.phoneDisplay}.`,
  default: `Thanks for reaching out! For anything specific, call us on ${NAP.phoneDisplay} or visit us at Cali Terrain, Bowenpally.`,
};

const WELCOME_MESSAGE = {
  role: "assistant",
  content: "Hi! Welcome to Cali Terrain.\n\nPick a question below or type your own.",
  id: "welcome",
};

function getBotResponse(text) {
  const lower = text.toLowerCase();
  if (lower.includes("trial") || lower.includes("book")) return BOT_RESPONSES.trial;
  if (lower.includes("kid") || lower.includes("child")) return BOT_RESPONSES.kids;
  if (lower.includes("weight") || lower.includes("lose") || lower.includes("fat")) return BOT_RESPONSES.weight;
  if (lower.includes("timing") || lower.includes("location") || lower.includes("where") || lower.includes("when")) return BOT_RESPONSES.timing;
  if (lower.includes("coach") || lower.includes("speak")) return BOT_RESPONSES.coach;
  if (lower.includes("adult") || lower.includes("calisthenics")) return BOT_RESPONSES.adult;
  return BOT_RESPONSES.default;
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showOptions, setShowOptions] = useState(true);
  const messagesEndRef = useRef(null);
  const idCounter = useRef(0);
  const nextId = () => `m${++idCounter.current}`;

  // Seed the welcome message the first time the panel opens (no effect needed).
  const toggleOpen = () => {
    const next = !open;
    setOpen(next);
    if (next && messages.length === 0) setMessages([WELCOME_MESSAGE]);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages]);

  // On phones the launcher lives in the sticky action bar (FloatingButtons),
  // which fires this event instead of owning chat state.
  useEffect(() => {
    const onBar = () => {
      setOpen((o) => !o);
      setMessages((m) => (m.length ? m : [WELCOME_MESSAGE]));
    };
    window.addEventListener("ct:chat", onBar);
    return () => window.removeEventListener("ct:chat", onBar);
  }, []);

  const sendMessage = (text) => {
    if (!text.trim() || loading) return;
    setShowOptions(false);
    setMessages((prev) => [...prev, { role: "user", content: text, id: nextId() }]);
    setInput("");
    setLoading(true);

    // A short pause so the reply doesn't land in the same frame as the question.
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "assistant", content: getBotResponse(text), id: nextId() }]);
      setLoading(false);
    }, 500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Launcher (tablet and up): stacks above the WhatsApp button, bottom right */}
      <button
        type="button"
        data-testid="chatbot-toggle-btn"
        onClick={toggleOpen}
        aria-label={open ? "Close quick answers" : "Open quick answers"}
        aria-expanded={open}
        aria-controls="chat-window"
        title="Quick answers"
        className={`fixed bottom-[calc(max(1rem,env(safe-area-inset-bottom))+3.75rem)] right-4 z-50 hidden h-12 w-12 items-center justify-center rounded-full shadow-md shadow-black/25 transition-[background-color,transform] duration-200 ease-out hover:scale-110 active:scale-95 motion-reduce:hover:scale-100 sm:flex ${
          open ? "border border-white/20 bg-[#1A2230]" : "bg-[#2E8DFF]"
        }`}
      >
        {open ? <X className="h-5 w-5 text-white" /> : <MessageCircle className="h-5 w-5 text-white" />}
      </button>

      {open && (
        <div
          id="chat-window"
          data-testid="chatbot-window"
          role="dialog"
          aria-label="Quick answers"
          className="fixed bottom-[calc(var(--ct-bar)+0.75rem)] left-4 right-4 z-50 flex h-[480px] max-h-[calc(100dvh-7rem-var(--ct-bar))] flex-col border border-white/10 bg-[#0E141C] shadow-2xl sm:bottom-[calc(max(1rem,env(safe-area-inset-bottom))+7.5rem)] sm:left-auto sm:max-h-[calc(100dvh-13rem)] sm:w-96"
        >
          {/* Header */}
          <div className="flex items-center gap-3 bg-[#1F6FE0] px-4 py-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
              <MessageCircle className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="font-heading text-sm tracking-wide text-white">CALI TERRAIN</p>
              <p className="text-xs text-white/80">Quick answers · For anything else, WhatsApp us</p>
            </div>
            <button type="button" onClick={toggleOpen} aria-label="Close" className="ml-auto grid h-11 w-11 place-items-center rounded-full text-white/85 hover:bg-white/15 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4" aria-live="polite">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] whitespace-pre-wrap px-3 py-2 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-[#1F6FE0] text-white"
                    : "border border-white/10 bg-[#1A2230] text-[#DCE4EE]"
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1 border border-white/10 bg-[#1A2230] px-4 py-3">
                  {[0, 150, 300].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2E8DFF] motion-reduce:animate-none" style={{ animationDelay: `${d}ms` }} />
                  ))}
                </div>
              </div>
            )}

            {showOptions && messages.length > 0 && (
              <div className="mt-2 flex flex-col gap-2">
                {QUICK_OPTIONS.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => sendMessage(opt.value)}
                    className="flex min-h-11 items-center justify-between border border-white/10 bg-[#1A2230] px-3 py-2 text-left text-xs text-white transition-colors duration-200 hover:border-[#2E8DFF]"
                  >
                    {opt.label}
                    <ChevronRight className="h-3 w-3 shrink-0 text-[#2E8DFF]" />
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-white/10 p-3">
            <label htmlFor="chat-input" className="sr-only">Your question</label>
            <input
              id="chat-input"
              data-testid="chatbot-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              autoComplete="off"
              className="ct-input flex-1 py-2"
              disabled={loading}
            />
            <button
              data-testid="chatbot-send-btn"
              type="submit"
              aria-label="Send"
              disabled={loading || !input.trim()}
              className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#2E8DFF] transition-colors duration-200 hover:bg-[#1F6FE0] disabled:opacity-50"
            >
              <Send className="h-4 w-4 text-white" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
