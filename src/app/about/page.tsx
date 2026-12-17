import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandTagline } from "@/components/BrandTagline";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { WorkVideo } from "@/components/WorkVideo";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Home Ranger Services",
  description:
    "Home Ranger Services is a heating and cooling company for Dallas–Fort Worth and Greater Austin, built on quality work, reliable service, and customers for life.",
  path: "/about",
});

const statements = [
  {
    label: "Our mission",
    body: "At Home Ranger Services, we measure success by the quality of our work, the reliability of our service, and the satisfaction of every customer we serve.",
  },
  {
    label: "Our vision",
    body: "To raise the standard of home service in every market we serve by delivering exceptional work, honoring our word, and building lasting trust that turns every customer relationship into a customer for life.",
  },
];

const values = [
  {
    title: "Integrity",
    body: "We do what is right, keep our word, and operate with honesty in every situation, even when people are not watching.",
  },
  {
    title: "Customer Satisfaction",
    body: "We put the customer experience first and work to earn customers for life.",
  },
  {
    title: "Quality",
    body: "We take pride in our workmanship and never accept cutting corners as the standard.",
  },
  {
    title: "Reliability",
    body: "We show up, follow through, and deliver on what we promise.",
  },
  {
    title: "Personal Accountability",
    body: "We own our actions, our results, and our responsibility to solve problems.",
  },
  {
    title: "Teamwork",
    body: "We communicate, support one another, and succeed together as one team.",
  },
  {
    title: "Trustworthiness",
    body: "We earn trust through consistency, transparency, professionalism, and dependable service.",
  },
  {
    title: "Respect",
    body: "We treat our customers, teammates, homes, and communities with dignity and care.",
  },
  {
    title: "Good Citizenship",
    body: "We strive to positively impact the communities we serve and represent Home Ranger with pride.",
  },
  {
    title: "Be the Difference",
    body: "We lead by example, challenge ourselves to improve, and leave every customer, team, and community better than we found it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-[860px] px-5 py-14 lg:py-20">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About" },
            ]}
          />
          <p className="kicker mt-8 text-copper">About Home Ranger Services</p>
          <h1 className="display mt-3 text-4xl text-navy md:text-6xl">Who we are</h1>
          <p className="mt-4 text-xl font-semibold text-copper"><BrandTagline /></p>
          <p className="mt-5 text-lg leading-relaxed text-mute">
            Home Ranger Services serves homes and small businesses in Dallas–Fort Worth and Greater Austin. We hold one standard in both markets: do quality work, show up when we said we would, keep our word, and earn every customer for life.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-14 lg:grid-cols-2 lg:py-20">
          <div className="flex min-h-80 items-end justify-center lg:min-h-[460px]">
            <Image
              src="/brand/mascot/home-ranger-technician.png"
              alt="Home Ranger Services HVAC technician"
              width={1312}
              height={1199}
              sizes="(min-width: 640px) 448px, calc(100vw - 2.5rem)"
              loading="lazy"
              className="h-auto w-full max-w-md"
            />
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-mute">
            <p>
              <strong className="font-semibold text-navy">Quality starts with the house in front of us.</strong> Dallas–Fort Worth and Greater Austin are not one climate and not one kind of house. North Texas still relies on a lot of gas furnaces. A large share of newer Austin-area homes are heat pumps. Attic ducts show up in both. We take pride in our workmanship, and the recommendation follows the equipment that is actually installed.
            </p>
            <p>
              <strong className="font-semibold text-navy">Integrity means doing what is right, even when no one is watching.</strong> We repair systems. Replacement is what we recommend when a repair is unsafe or a poor way to spend the money, and you see both prices when that is a real choice. We would rather earn a customer for life than a bigger ticket today.
            </p>
            <p>
              <strong className="font-semibold text-navy">Trust is earned through transparency.</strong> Choosing a contractor should not require translating a sales pitch. If you are comparing quotes, or you want a second look at a system someone else recommended, we will tell you what we can see and what we cannot.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f7f8]">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-14 lg:grid-cols-2 lg:py-20">
          <div className="space-y-5 text-lg leading-relaxed text-mute lg:order-1">
            <p>
              <strong className="font-semibold text-navy">Reliability means we show up and follow through.</strong> If the arrival window changes, you hear it from us. Findings, model numbers, and the price you approved go on the paperwork before any work starts, so you never have to reconstruct a visit from memory.
            </p>
            <p>
              <strong className="font-semibold text-navy">Respect for your home is part of the job.</strong> Shoe covers, a clear path to the equipment, and a clean work area when we leave.
            </p>
            <p>
              <strong className="font-semibold text-navy">We own our results.</strong> Ask for the Texas Air Conditioning and Refrigeration Contractor license and the insurance certificate before work starts.
              {site.license
                ? ` Our license number is ${site.license}.`
                : " When a license number is posted on this site, that is the number to verify."}{" "}
              Service agreements, diagnostic fees, and any financing terms are the ones written on your paperwork for that job. This website explains how we work. It is not a substitute for that paperwork.
            </p>
            <p>
              <strong className="font-semibold text-navy">One team, held to one standard.</strong> We hire technicians and installers in Dallas–Fort Worth and Greater Austin who take pride in their work, support one another, and can talk to a homeowner without a script. See{" "}
              <Link href="/careers" className="font-semibold text-navy underline">
                Careers
              </Link>
              .
            </p>
          </div>
          <div className="relative min-h-80 overflow-hidden lg:order-2 lg:min-h-[460px]">
            <Image
              src="/photos/rooftop-repair.jpg"
              alt="Technician repairing an open rooftop air conditioner"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:grid-cols-2 lg:gap-16 lg:py-20">
          {statements.map((statement) => (
            <div key={statement.label} className="border-l-4 border-copper pl-6">
              <p className="kicker text-copper">{statement.label}</p>
              <p className="mt-4 text-xl leading-relaxed text-navy md:text-2xl">{statement.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-5 py-14 lg:py-20">
          <p className="kicker text-copper">Our values</p>
          <h2 className="display mt-3 max-w-3xl text-4xl text-navy md:text-5xl">The values that drive the visit</h2>
          <ol className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {values.map((value, index) => (
              <li key={value.title} className="flex gap-4">
                <span className="display w-8 shrink-0 text-2xl text-copper" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-navy">{value.title}</h3>
                  <p className="mt-2 leading-relaxed text-mute">{value.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-[1100px] items-center gap-10 px-5 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div>
            <h2 className="display text-4xl text-white md:text-5xl">Honest HVAC work, clearly explained</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
              We explain what we found, show you the options, and review the written price before work begins.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-lg font-bold">Clear recommendations</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Repair, duct correction, or replacement, in plain language, with the reason for each.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold">Written price</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  The scope you approve is the scope you are billed. A payment plan does not change what the job includes.
                </p>
              </div>
            </div>
            <WorkVideo src="/videos/roof-service.mp4" poster="/photos/rooftop-repair.jpg" label="Watch a rooftop visit" />
          </div>
          <div className="relative min-h-72 overflow-hidden lg:min-h-[420px]">
            <Image
              src="/photos/rooftop-gauges.jpg"
              alt="Technician checking refrigerant gauges on a rooftop air conditioner"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
