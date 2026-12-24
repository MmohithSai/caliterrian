import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Clock, MapPin, Phone, Send } from "lucide-react";
import { InstagramIcon as Instagram, WhatsAppIcon as WhatsApp } from "@/components/icons";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import PageBackdrop from "@/components/PageBackdrop";
import { Heading, MapEmbed } from "@/components/home/ui";
import { reveal, stagger, vpOnce } from "@/components/home/anim";
import { submitAndOpenWhatsApp } from "@/lib/leads";
import { HOURS, NAP, SOCIAL, telLink, waLink } from "@/data/site";
import { trackFormSubmit, trackWhatsApp, trackCall } from "@/lib/analytics";

const PROGRAMS = ["Adult Calisthenics", "Kids Calisthenics", "Weight Loss", "Bodyweight Strength", "Functional Fitness", "Mobility & Flexibility", "Beginner Program", "Handstand & Skill Training", "Personal Coaching", "Group Training", "Other"];

// The three direct lines. Brand colours stay on the icon tile only; the rows
// themselves share one surface so the list reads as a single element.
const CHANNELS = [
  {
    id: "whatsapp",
    href: waLink("Hi, I would like to know more about Cali Terrain."),
    external: true,
    icon: WhatsApp,
    tile: "bg-[#25D366] text-[#04101F]",
    title: "Chat on WhatsApp",
    subtitle: "Fastest response: we reply within minutes",
    onTrack: () => trackWhatsApp("contact"),
  },
  {
    id: "phone",
    href: telLink(),
    icon: Phone,
    tile: "bg-[#2E8DFF] text-[#04101F]",
    title: NAP.phoneDisplay,
    subtitle: "Call us directly during training hours",
    onTrack: () => trackCall("contact"),
  },
  {
    id: "instagram",
    href: SOCIAL.instagram,
    external: true,
    icon: Instagram,
    tile: "bg-[linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)] text-white",
    title: SOCIAL.instagramHandle,
    subtitle: "Follow for daily training content",
  },
];

export default function Contact({ onBookTrial }) {
  const [form, setForm] = useState({ name: "", phone: "", age: "", fitness_goal: "", interested_program: "", message: "", company: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // `required` + `pattern` on the fields do the validation; the browser shows
  // the message beside the field and blocks the submit.
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { company, fitness_goal, interested_program, ...rest } = form;
    if (company) return; // honeypot: bots fill the hidden field
    setSubmitting(true);
    trackFormSubmit("contact");
    trackWhatsApp("contact_form");
    await submitAndOpenWhatsApp(
      "Contact",
      { ...rest, goal: fitness_goal, program: interested_program },
      [
        "Hi Cali Terrain! I have a question.\n",
        `Name: ${form.name}`,
        `Phone: ${form.phone}`,
        interested_program && `Program: ${interested_program}`,
        fitness_goal && `Goal: ${fitness_goal}`,
        form.message && `\n${form.message}`,
      ].filter(Boolean).join("\n"),
    );
    setSubmitting(false); // back button may restore this page from bfcache
  };

  return (
    <div className="relative isolate min-h-screen bg-obsidian pt-24">
      <SEO type="gym" title="Contact Cali Terrain: Calisthenics Gym in Bowenpally" description="Visit our calisthenics gym on Sikh Road near DPS School, Diamond Point, Bowenpally, Secunderabad. Call +91 86884 58907. One-hour batches Mon–Fri, 5–11 AM and 5–9 PM (5–6 PM kids only)." path="/contact" />
      <PageBackdrop />

      <PageHero
        eyebrow="Get In Touch"
        lines={["CONTACT", "US"]}
        ghost="HELLO"
        sub="Have questions? Want to book a trial? We're here to help."
      />

      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          {/* Find us */}
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={vpOnce}>
            <Heading lines={["Find", "Us."]} size="text-4xl sm:text-5xl" />
            <motion.p variants={reveal} className="ct-sub mt-5 text-sm">
              Our calisthenics gym is on Sikh Road near DPS School at Diamond Point,
              Bowenpally, about five minutes from Paradise Circle and easy to reach from
              Trimulgherry, Marredpally, Alwal, Karkhana and Begumpet. One-hour batches
              run Monday to Friday, 5:00&nbsp;AM–11:00&nbsp;AM and 5:00&nbsp;PM–9:00&nbsp;PM
              (5:00–6:00&nbsp;PM is a kids-only batch).
            </motion.p>

            <motion.ul variants={reveal} className="mt-8 divide-y divide-[#1E2A38] border border-[#1E2A38] bg-[#131B25]">
              {CHANNELS.map(({ id, href, external, icon: Icon, tile, title, subtitle, onTrack }) => (
                <li key={id}>
                  <a
                    href={href}
                    onClick={onTrack}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 p-4 transition-colors duration-200 hover:bg-[#18222E]"
                  >
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center ${tile}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-white transition-colors duration-200 group-hover:text-[#6FB0FF]">{title}</span>
                      <span className="block text-xs text-[#9AA7B6]">{subtitle}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#9AA7B6] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#2E8DFF]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </motion.ul>

            {/* Address + hours: the two facts people come to this page for */}
            <motion.dl variants={reveal} className="mt-6 grid gap-px border border-[#1E2A38] bg-[#1E2A38] sm:grid-cols-2">
              <div className="flex gap-3 bg-[#131B25] p-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#2E8DFF]" aria-hidden="true" />
                <div>
                  <dt className="text-sm font-bold text-white">{NAP.name}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#9AA7B6]">
                    {NAP.addressLines.map((line) => (
                      <span key={line} className="block">{line}</span>
                    ))}
                  </dd>
                </div>
              </div>
              <div className="flex gap-3 bg-[#131B25] p-5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#2E8DFF]" aria-hidden="true" />
                <div>
                  <dt className="text-sm font-bold text-white">Open {HOURS.days}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#9AA7B6]">
                    <span className="block">Morning {HOURS.morning}</span>
                    <span className="block">Evening {HOURS.evening}</span>
                    <span className="mt-1 block text-xs">One-hour batches · 5–6 PM is kids only</span>
                  </dd>
                </div>
              </div>
            </motion.dl>

            <motion.div variants={reveal} className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={onBookTrial} className="btn-primary justify-center text-sm">
                Book Free Trial <ArrowRight className="h-4 w-4" />
              </button>
              <a href={NAP.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary justify-center text-sm">
                <MapPin className="h-4 w-4" /> Get Directions
              </a>
            </motion.div>

            <motion.div variants={reveal} className="mt-8">
              <MapEmbed />
            </motion.div>
          </motion.div>

          {/* Message form */}
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={vpOnce}>
            <Heading lines={["Send Us", "A Message."]} size="text-4xl sm:text-5xl" />
            <motion.p variants={reveal} className="ct-sub mt-5 text-sm">
              Fill this in and the last step opens WhatsApp with your message ready to send.
            </motion.p>
            <motion.form variants={reveal} onSubmit={handleSubmit} className="mt-8 space-y-5">
              {/* Honeypot: hidden from humans, bots fill it → silently rejected server-side */}
              <input
                type="text" name="company" value={form.company} onChange={handleChange}
                tabIndex={-1} autoComplete="off" aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 opacity-0" />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="ct-label">Name *</label>
                  <input
                    id="contact-name" type="text" name="name" value={form.name} onChange={handleChange} required
                    autoComplete="name" placeholder="Your full name" className="ct-input"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="ct-label">Phone *</label>
                  <input
                    id="contact-phone" type="tel" name="phone" value={form.phone} onChange={handleChange} required
                    autoComplete="tel" inputMode="tel" pattern="\+?[\d\s\-]{7,15}"
                    title="Enter a valid phone number, digits only"
                    placeholder="Your mobile number" className="ct-input"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-age" className="ct-label">Age</label>
                <input
                  id="contact-age" type="text" name="age" value={form.age} onChange={handleChange}
                  inputMode="numeric" maxLength={3} placeholder="Your age" className="ct-input"
                />
              </div>
              <div>
                <label htmlFor="contact-goal" className="ct-label">Fitness Goal</label>
                <input
                  id="contact-goal" type="text" name="fitness_goal" value={form.fitness_goal} onChange={handleChange}
                  placeholder="e.g. Lose weight, build strength..." className="ct-input"
                />
              </div>
              <div>
                <label htmlFor="contact-program" className="ct-label">Interested Program</label>
                <select id="contact-program" name="interested_program" value={form.interested_program} onChange={handleChange} className="ct-input">
                  <option value="">Select a program</option>
                  {PROGRAMS.map((p) => (<option key={p} value={p}>{p}</option>))}
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="ct-label">Message</label>
                <textarea
                  id="contact-message" name="message" value={form.message} onChange={handleChange} rows={4}
                  placeholder="Any other questions..." className="ct-input resize-none"
                />
              </div>
              <button type="submit" disabled={submitting} className="btn-primary w-full justify-center text-sm">
                {submitting ? "Opening WhatsApp..." : "Send Message"} {!submitting && <Send className="h-4 w-4" />}
              </button>
              <p className="text-xs leading-relaxed text-[#8A99AB]">
                We use these details only to reply to you.{" "}
                <Link to="/privacy" className="text-[#9AA7B6] underline underline-offset-2 hover:text-white">Privacy</Link>
              </p>
            </motion.form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
