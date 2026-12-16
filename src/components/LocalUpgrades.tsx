import { site } from "@/content/site";

const linkClass = "font-semibold underline underline-offset-4";

/**
 * "Call (512) 866-4585 or book your $69 tune-up": the phone is a tel: link and
 * booking uses the site's existing Housecall Pro booking link.
 */
export function ManorCtaLine({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <p className={`text-lg font-semibold ${tone === "dark" ? "text-white" : "text-ink"}`}>
      Call{" "}
      <a href={`tel:${site.phoneTel}`} className={linkClass}>
        {site.phoneDisplay}
      </a>{" "}
      or{" "}
      <a href={site.bookingUrl} className={linkClass}>
        book your $69 tune-up
      </a>
    </p>
  );
}

export function ManorCtaButtons() {
  return (
    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a href={`tel:${site.phoneTel}`} className="btn btn-primary w-full sm:w-auto">
        <span className="min-w-0 text-balance">Call {site.phoneDisplay}</span>
      </a>
      <a href={site.bookingUrl} className="btn btn-line w-full sm:w-auto">
        <span className="min-w-0 text-balance">Book your $69 tune-up</span>
      </a>
    </div>
  );
}

/** Above-the-fold Manor CTA, placed directly under the H1. */
export function ManorTopCta() {
  return (
    <div className="mt-6 rounded-2xl bg-cream px-5 py-4">
      <ManorCtaLine />
      <ManorCtaButtons />
    </div>
  );
}

/** Bottom-of-page Manor CTA band. */
export function ManorBottomCta() {
  return (
    <section className="bg-navy text-white" aria-label="Call or book">
      <div className="mx-auto max-w-[1200px] px-5 py-12 text-center md:py-16">
        <h2 className="display text-3xl text-white md:text-4xl">Ready for HVAC service in Manor?</h2>
        <div className="mt-5 flex justify-center">
          <ManorCtaLine tone="dark" />
        </div>
        <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap">
          <a href={`tel:${site.phoneTel}`} className="btn btn-primary w-full sm:w-auto">
            <span className="min-w-0 text-balance">Call {site.phoneDisplay}</span>
          </a>
          <a href={site.bookingUrl} className="btn btn-light w-full sm:w-auto">
            <span className="min-w-0 text-balance">Book your $69 tune-up</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/**
 * "Heat pump down? Call (512) 866-4585 for heating repair or a free replacement quote."
 * The phone is a tel: link; the free replacement quote links to online booking.
 */
export function PflugervilleHeatingCta({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={`text-lg font-semibold ${tone === "dark" ? "text-white" : "text-ink"} ${className}`}
    >
      Heat pump down? Call{" "}
      <a href={`tel:${site.phoneTel}`} className={linkClass}>
        {site.phoneDisplay}
      </a>{" "}
      for heating repair or a{" "}
      <a href={site.bookingUrl} className={linkClass}>
        free replacement quote
      </a>
      .
    </p>
  );
}

export function PflugervilleHeatingCtaBand() {
  return (
    <section className="bg-navy text-white" aria-label="Call or book">
      <div className="mx-auto max-w-[1200px] px-5 py-12 text-center md:py-16">
        <div className="flex justify-center">
          <PflugervilleHeatingCta tone="dark" className="md:text-2xl" />
        </div>
        <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap">
          <a href={`tel:${site.phoneTel}`} className="btn btn-primary w-full sm:w-auto">
            <span className="min-w-0 text-balance">Call {site.phoneDisplay}</span>
          </a>
          <a href={site.bookingUrl} className="btn btn-light w-full sm:w-auto">
            <span className="min-w-0 text-balance">Get a free replacement quote</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function OfferCard({
  price,
  title,
  body,
}: {
  price: string;
  title: string;
  body: string;
}) {
  return (
    <div className="panel p-5">
      <p className="font-serif text-3xl text-copper">{price}</p>
      <p className="mt-1 font-semibold">{title}</p>
      <p className="mt-2 text-sm leading-relaxed text-mute">{body}</p>
    </div>
  );
}

