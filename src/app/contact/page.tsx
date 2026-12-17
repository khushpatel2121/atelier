import type { Metadata } from "next";
import ContactForms from "@/components/ContactForms";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ui/Reveal";
import { getContact } from "@/sanity/content";

export const metadata: Metadata = {
  title: "Contact · Atelier X Architects",
  description: "Get in touch with Atelier X Architects about a new project.",
};

const item = "text-[11px] font-light uppercase tracking-[0.3em] text-ink/50";
const link = "text-lg font-light transition-opacity hover:opacity-60 md:text-xl";

export default async function ContactPage() {
  const contact = await getContact();
  return (
    <main className="relative z-10 rounded-b-[2.5rem] bg-sand pb-24 md:rounded-b-[3.5rem] md:pb-36">
      <PageHeader
        number="01"
        label="Contact"
        title="Let's talk about your project."
        intro="Planning a project, or interested in working with us? Choose the form that fits and we will reply within a few working days."
      />

      <section className="wrap grid gap-14 border-t border-line pt-10 md:grid-cols-12 md:gap-16 md:pt-14">
        <Reveal className="order-2 space-y-9 md:order-none md:col-span-4">
          <div>
            <p className={item}>Email</p>
            <a href={`mailto:${contact.email}`} className={`mt-2 inline-block ${link}`}>{contact.email}</a>
          </div>
          <div>
            <p className={item}>Phone</p>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className={`mt-2 inline-block ${link}`}>{contact.phone}</a>
          </div>
          <div>
            <p className={item}>Studio</p>
            <address className="mt-2 text-lg font-light not-italic leading-snug md:text-xl">
              {contact.address.map((line, i) => (
                <span key={i} className="block">{line}</span>
              ))}
            </address>
            {contact.hours && <p className="mt-2 text-sm font-light text-ink/60">{contact.hours}</p>}
          </div>
          <div>
            <p className={item}>Follow</p>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
              {contact.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="text-sm font-light underline-offset-4 transition-opacity hover:underline hover:opacity-70">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="order-1 md:order-none md:col-span-8">
          <ContactForms email={contact.email} workEmail={contact.workEmail} />
        </Reveal>
      </section>
    </main>
  );
}
