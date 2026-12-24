import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import PageBackdrop from "@/components/PageBackdrop";
import { NAP, telLink, waLink } from "@/data/site";

// Plain-language privacy notice. Each statement describes what the code
// actually does (src/lib/leads.js, src/lib/analytics.js, index.html); update
// this page whenever those change. Not legal advice: have it reviewed.
const UPDATED = "24 December 2026";

export default function Privacy() {
  return (
    <div className="relative isolate min-h-screen bg-obsidian pt-24">
      <SEO title="Privacy" description="What Cali Terrain collects when you book a trial or send a message, where it is kept, and how to ask us to delete it." path="/privacy" />
      <PageBackdrop />

      <article className="mx-auto max-w-3xl px-6 pb-24 pt-12">
        <p className="ct-eyebrow">Privacy</p>
        <h1 className="ct-display mt-4 text-5xl sm:text-6xl">
          <span className="block">Your Details,</span>
          <span className="accent block">Plainly Explained.</span>
        </h1>
        <p className="mt-5 text-sm text-[#9AA7B6]">Last updated {UPDATED}</p>

        <div className="prose-dark mt-10">
          <h2>What we collect</h2>
          <p>
            When you use the trial booking form or the contact form, we collect what you type into it:
            your name and phone number, and, if you choose to give them, your age, the program you are
            interested in, your fitness goal, your preferred time and your message.
          </p>
          <p>We do not ask you to create an account, and we do not collect payment details on this website.</p>

          <h2>What we use it for</h2>
          <p>
            Only to reply to you and arrange your session at {NAP.name}. We do not sell your details
            and we do not pass them to advertisers.
          </p>

          <h2>Where it goes</h2>
          <ul>
            <li>
              <strong>Our enquiry sheet.</strong> Your form is saved to a private Google Sheet that our
              team uses to follow up, and a copy is emailed to the gym. Google stores that data on our behalf.
            </li>
            <li>
              <strong>WhatsApp.</strong> After you submit, the site opens WhatsApp with your message
              filled in. Nothing is sent on WhatsApp until you press send, and from then on WhatsApp's
              own privacy policy applies.
            </li>
          </ul>
          <p>The "Quick answers" chat on this site runs entirely in your browser. What you type there is not saved or sent to us.</p>

          <h2>Analytics and embedded content</h2>
          <p>
            If analytics is switched on, Google Analytics records anonymous usage such as which pages
            are viewed and which buttons are pressed. We never send your name or phone number to it.
          </p>
          <p>
            The site loads fonts from Google Fonts and, when you open the map, an embedded Google Map.
            Google may receive your IP address when those load.
          </p>

          <h2>Children</h2>
          <p>
            We run batches for children aged 6 to 16. Enquiries for a child should be made by a parent
            or guardian, using the adult's own phone number.
          </p>

          <h2>Seeing or deleting your details</h2>
          <p>
            You can ask us what we hold about you, ask us to correct it, or ask us to delete it. Call
            us on <a href={telLink()}>{NAP.phoneDisplay}</a> or{" "}
            <a href={waLink("Hi, I have a question about my personal details.")} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>,
            and we will act on it.
          </p>

          <h2>Who we are</h2>
          <p>
            {NAP.name}, {NAP.street}, {NAP.locality}, {NAP.region} {NAP.postalCode}.
          </p>
        </div>

        <Link to="/contact" className="btn-secondary mt-10 text-sm">Contact Us</Link>
      </article>
    </div>
  );
}
