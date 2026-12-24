import { useState } from "react";
import { Link } from "react-router-dom";
import { X, ChevronRight } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { submitAndOpenWhatsApp } from "@/lib/leads";
import { trackFormSubmit, trackWhatsApp } from "@/lib/analytics";

const PROGRAMS = [
  "Adult Calisthenics", "Kids Calisthenics", "Weight Loss", "Bodyweight Strength",
  "Functional Fitness", "Mobility & Flexibility", "Beginner Program",
  "Handstand & Skill Training", "Personal Coaching", "Group Training", "Other",
];

const TIME_SLOTS = ["Morning (5AM - 11AM)", "Evening (5PM - 9PM)", "Flexible"];

const emptyForm = { name: "", phone: "", age: "", program: "", goal: "", preferred_time: "", company: "" };

const waMessage = (form) =>
  `Hi Cali Terrain! I'd like to book a free trial.

Name: ${form.name}
Phone: ${form.phone}
Age: ${form.age || "Not specified"}
Program: ${form.program || "Not specified"}
Goal: ${form.goal || "Not specified"}
Preferred Time: ${form.preferred_time || "Flexible"}`;

// Rendered only while open (App.jsx), so mounting is opening.
export default function TrialBookingModal({ onClose }) {
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // `required` + `pattern` on the fields do the validation; the browser shows
  // the message beside the field and blocks the submit.
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { company, ...fields } = form;
    if (company) return; // honeypot: bots fill the hidden field
    setSubmitting(true);
    trackFormSubmit("trial_booking");
    trackWhatsApp("trial_booking");
    await submitAndOpenWhatsApp("Trial", fields, waMessage(form));
    setSubmitting(false); // back button may restore this page from bfcache
  };

  return (
    <Modal onClose={onClose} label="Book your free trial" panelClassName="w-full max-w-lg border border-white/10 bg-[#0E141C] p-6 sm:p-8">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-2 top-2 grid h-11 w-11 place-items-center text-[#9AA7B6] transition-colors hover:text-white"
      >
        <X className="h-5 w-5" />
      </button>

      <p className="section-tag">Start Your Journey</p>
      <h2 className="font-heading text-3xl text-white">BOOK YOUR FREE TRIAL</h2>
      <p className="mb-6 mt-1 text-sm text-[#9AA7B6]">Takes a minute. The last step opens WhatsApp so we can confirm your slot.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Honeypot: bots fill it → dropped before submit */}
        <input
          type="text" name="company" value={form.company} onChange={handleChange}
          tabIndex={-1} autoComplete="off" aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 opacity-0" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="trial-name" className="ct-label">Name *</label>
            <input
              id="trial-name" type="text" name="name" value={form.name} onChange={handleChange} required
              autoComplete="name" placeholder="Your full name" className="ct-input"
            />
          </div>
          <div>
            <label htmlFor="trial-phone" className="ct-label">Phone *</label>
            <input
              id="trial-phone" type="tel" name="phone" value={form.phone} onChange={handleChange} required
              autoComplete="tel" inputMode="tel" pattern="\+?[\d\s\-]{7,15}"
              title="Enter a valid phone number, digits only"
              placeholder="Your mobile number" className="ct-input"
            />
          </div>
        </div>

        <div>
          <label htmlFor="trial-age" className="ct-label">Age</label>
          <input
            id="trial-age" type="text" name="age" value={form.age} onChange={handleChange}
            inputMode="numeric" maxLength={3} placeholder="Your age" className="ct-input"
          />
        </div>

        <div>
          <label htmlFor="trial-program" className="ct-label">Interested Program</label>
          <select id="trial-program" name="program" value={form.program} onChange={handleChange} className="ct-input">
            <option value="">Select a program</option>
            {PROGRAMS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="trial-goal" className="ct-label">Fitness Goal</label>
          <input
            id="trial-goal" type="text" name="goal" value={form.goal} onChange={handleChange}
            placeholder="e.g. Lose weight, build strength, first pull-up..." className="ct-input"
          />
        </div>

        <div>
          <label htmlFor="trial-time" className="ct-label">Preferred Time</label>
          <select id="trial-time" name="preferred_time" value={form.preferred_time} onChange={handleChange} className="ct-input">
            <option value="">Select preferred time</option>
            {TIME_SLOTS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <button type="submit" disabled={submitting} className="btn-primary w-full justify-center text-sm">
          {submitting ? "Opening WhatsApp..." : "Book Free Trial"}
          {!submitting && <ChevronRight className="h-4 w-4" />}
        </button>
        <p className="text-xs leading-relaxed text-[#8A99AB]">
          We use these details only to arrange your session.{" "}
          <Link to="/privacy" onClick={onClose} className="text-[#9AA7B6] underline underline-offset-2 hover:text-white">Privacy</Link>
        </p>
      </form>
    </Modal>
  );
}
