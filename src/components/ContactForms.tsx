"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { EASE_OUT } from "@/lib/motion";

type Audience = "client" | "work";

const field =
  "w-full border-0 border-b border-ink/25 bg-transparent py-3 text-base font-light outline-none transition-colors placeholder:text-ink/35 focus:border-ink";
const labelCls = "mb-1 block text-[11px] font-light uppercase tracking-[0.25em] text-ink/55";

// Row of option chips (single choice).
function Chips({ legend, options, value, onChange }: { legend: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className={labelCls}>{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => onChange(t)}
            aria-pressed={value === t}
            className={`border px-4 py-2 text-xs font-light uppercase tracking-[0.2em] transition-colors ${
              value === t ? "border-ink bg-ink text-sand" : "border-ink/25 text-ink/70 hover:border-ink"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

// Neither form has a server behind it yet. "Send" opens the visitor's own email app with the message
// already written and addressed to the right inbox. (A hosted email service can replace this later.)
function send(to: string, subject: string, body: string) {
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function ClientForm({ to }: { to: string }) {
  const types = ["Residential", "Corporate", "Retail", "Something else"];
  const [type, setType] = useState(types[0]);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        send(
          to,
          `New project enquiry: ${type}`,
          `${f.get("message")}\n\nName: ${f.get("name")}\nEmail: ${f.get("email")}\nPhone: ${f.get("phone") || "-"}\nSite location: ${f.get("location") || "-"}\nProject type: ${type}`,
        );
      }}
      className="space-y-8"
    >
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className={labelCls}>Your name</label>
          <input id="c-name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="c-email" className={labelCls}>Your email</label>
          <input id="c-email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="c-phone" className={labelCls}>Phone (optional)</label>
          <input id="c-phone" name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
        <div>
          <label htmlFor="c-location" className={labelCls}>Site location (optional)</label>
          <input id="c-location" name="location" placeholder="City or area" className={field} />
        </div>
      </div>
      <Chips legend="Type of project" options={types} value={type} onChange={setType} />
      <div>
        <label htmlFor="c-message" className={labelCls}>Tell us about your project</label>
        <textarea id="c-message" name="message" required rows={5} placeholder="The site, the brief, the timeline…" className={`${field} resize-none`} />
      </div>
      <button type="submit" className="bg-ink px-8 py-4 text-xs font-normal uppercase tracking-[0.25em] text-sand transition-opacity hover:opacity-80">
        Send enquiry
      </button>
    </form>
  );
}

function WorkForm({ to }: { to: string }) {
  const kinds = ["A job", "Internship", "Collaboration", "Something else"];
  const [kind, setKind] = useState(kinds[0]);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        send(
          to,
          `Work enquiry: ${kind}`,
          `${f.get("message")}\n\nName: ${f.get("name")}\nEmail: ${f.get("email")}\nInterested in: ${kind}\nPortfolio / LinkedIn: ${f.get("link") || "-"}`,
        );
      }}
      className="space-y-8"
    >
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="w-name" className={labelCls}>Your name</label>
          <input id="w-name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="w-email" className={labelCls}>Your email</label>
          <input id="w-email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
      </div>
      <Chips legend="I am interested in" options={kinds} value={kind} onChange={setKind} />
      <div>
        <label htmlFor="w-link" className={labelCls}>Portfolio or LinkedIn link</label>
        <input id="w-link" name="link" type="url" placeholder="https://" className={field} />
      </div>
      <div>
        <label htmlFor="w-message" className={labelCls}>A few lines about you</label>
        <textarea id="w-message" name="message" required rows={5} placeholder="Your background, what you do, and what you would like to work on with us…" className={`${field} resize-none`} />
      </div>
      <button type="submit" className="bg-ink px-8 py-4 text-xs font-normal uppercase tracking-[0.25em] text-sand transition-opacity hover:opacity-80">
        Send message
      </button>
    </form>
  );
}

const tabs: { id: Audience; label: string }[] = [
  { id: "client", label: "I have a project" },
  { id: "work", label: "I want to work with you" },
];

// A toggle that swaps between two separate forms: one for clients, one for people who want to work with the studio.
// `email` and `workEmail` come from Contact details in Sanity.
export default function ContactForms({ email, workEmail }: { email: string; workEmail: string }) {
  const [tab, setTab] = useState<Audience>("client");

  return (
    <div>
      <div role="tablist" aria-label="Who is getting in touch?" className="mb-10 flex gap-8 border-b border-line">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            type="button"
            onClick={() => setTab(t.id)}
            className={`relative pb-3 text-sm transition-opacity duration-500 md:text-base ${tab === t.id ? "opacity-100" : "opacity-45 hover:opacity-80"}`}
          >
            {t.label}
            <span aria-hidden className={`absolute inset-x-0 -bottom-px h-0.5 origin-left bg-ink transition-transform duration-500 ${tab === t.id ? "scale-x-100" : "scale-x-0"}`} />
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <m.div
          key={tab}
          role="tabpanel"
          id={`panel-${tab}`}
          aria-labelledby={`tab-${tab}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
        >
          {tab === "client" ? <ClientForm to={email} /> : <WorkForm to={workEmail} />}
        </m.div>
      </AnimatePresence>
    </div>
  );
}
