import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import StudioShell from "@/components/StudioShell";

export default function NotFound() {
  return (
    <StudioShell>
      <section className="bg-paper py-28 md:py-36">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
            Page not found
          </p>
          <h1 className="mt-5 font-display text-4xl sm:text-6xl font-normal text-navy">
            That page does not exist.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted">
            The link may be outdated or moved. You can return to the homepage or browse the portfolio below.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/" className="pill-btn pill-btn-primary-light">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Return home
            </Link>
            <Link href="/work" className="pill-btn pill-btn-outline-dark">
              Explore my work
            </Link>
          </div>
        </div>
      </section>
    </StudioShell>
  );
}
