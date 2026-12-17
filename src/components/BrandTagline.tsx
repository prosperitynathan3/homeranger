import { site } from "@/content/site";

/** The company tagline, with the trademark sign set small so it does not compete with the words. */
export function BrandTagline({ className }: { className?: string }) {
  const words = site.tagline.replace(/™$/, "");
  return (
    <span className={className}>
      {words}
      <span className="ml-[0.05em] align-top text-[max(0.3em,0.625rem)] font-normal leading-none">™</span>
    </span>
  );
}
