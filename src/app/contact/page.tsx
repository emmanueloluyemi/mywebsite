import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import StudioShell from "@/components/StudioShell";
import ContactForm from "@/app/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell Emmanuel Oluyemi what is happening with your business. Start a calm, no-pressure conversation via email, Upwork or the contact form.",
};

export default function ContactPage() {
  return (
    <StudioShell>
      <section className="bg-navy text-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
            Contact
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.025em]">
            Tell me what&apos;s happening with your business.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-paper/80">
            You don&apos;t need to have everything figured out before getting in touch. Tell me a little about your business, what you&apos;re trying to achieve or what you think could be improved.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-14 lg:grid-cols-12">
            {/* Direct Details */}
            <aside className="lg:col-span-4 space-y-8">
              <div className="border-t border-line pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                  Direct email
                </p>
                <a
                  href="mailto:oluyemiemmanuel21@gmail.com"
                  className="mt-3 inline-flex items-center gap-2 text-base font-medium text-navy underline decoration-navy/30 underline-offset-4 transition-colors hover:text-orange hover:decoration-orange break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  oluyemiemmanuel21@gmail.com
                </a>
              </div>

              <div className="border-t border-line pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                  Upwork
                </p>
                <a
                  href="https://www.upwork.com/freelancers/~01c06bedf0cb7cfed6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-base font-medium text-navy underline decoration-navy/30 underline-offset-4 transition-colors hover:text-orange hover:decoration-orange"
                >
                  View my Upwork profile
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                </a>
              </div>

              <div className="border-t border-line pt-6 text-sm leading-relaxed text-navy/80 space-y-3">
                <p className="font-semibold text-navy">
                  What happens after you message
                </p>
                <p>
                  I read every enquiry personally and reply with practical thoughts, clarifying questions or suggested next steps.
                </p>
                <p>
                  An initial conversation carries no obligation. Paid implementation only begins once scope, deliverables and fee are agreed in writing.
                </p>
              </div>
            </aside>

            {/* Form */}
            <div className="lg:col-span-8 border border-line bg-paper-deep p-7 sm:p-10 md:p-12">
              <h2 className="font-display text-2xl sm:text-3xl text-navy">
                Send an enquiry
              </h2>
              <p className="mt-2 text-sm text-muted">
                Fields marked with an asterisk are required. Messages are delivered via Formspree directly to my inbox.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </StudioShell>
  );
}
