import Link from "next/link";
import { Mail, CalendarCheck, ArrowRight } from "lucide-react";

/**
 * Inline conversion CTA for location pages — placed once per page, after the
 * services section. Offers the two highest-intent channels side by side:
 *   • WhatsApp (instant chat, prefilled with the city)
 *   • Book a free consultation
 * Deliberately a single, well-placed card per page so CTAs never feel spammy.
 * The global floating WhatsApp button handles the persistent/sticky channel.
 */
export default function LocationCTA({ city }: { city: string }) {
  const waText = encodeURIComponent(
    `Hi Saudi Event Management! I'd like to plan an event in ${city}. Could you share availability and a proposal?`
  );
  const waUrl = `mailto:infosaudieventmanagement@gmail.com?subject=Event%20enquiry&body=${waText}`;

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-20">
      <div className="max-w-5xl mx-auto">
        <div
          className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-emerald-50/50 px-7 py-10 md:px-12 md:py-12"
          style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl">
              <span className="section-label mb-3 flex">
                <span className="w-6 h-0.5 rounded-full bg-[var(--primary)] opacity-40" />
                Plan Your {city} Event
              </span>
              <h2 className="text-2xl md:text-[28px] font-semibold text-neutral-900 mb-3" style={{ letterSpacing: "-0.02em" }}>
                Talk to an event planner in {city}
              </h2>
              <p className="text-neutral-500 text-[15px] leading-relaxed">
                Share your dates and vision — our local team replies by email,
                or book a free consultation to plan your event step by step.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <a
                href={waUrl}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[var(--primary)] text-white text-[14px] font-semibold transition-transform hover:scale-[1.02]"
                style={{ boxShadow: "0 6px 18px rgba(13,107,78,0.30), inset 0 1px 0 rgba(255,255,255,0.18)" }}
              >
                <Mail size={18} />
                Email us
              </a>
              <Link
                href="/consultation"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-neutral-200 text-neutral-800 text-[14px] font-semibold transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                <CalendarCheck size={16} />
                Book a Free Consultation
              </Link>
            </div>
          </div>

          <div className="mt-7 pt-6 border-t border-emerald-100/80">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--primary)] hover:text-[var(--primary-dark)] transition-colors"
            >
              Prefer email? Request a detailed proposal
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
