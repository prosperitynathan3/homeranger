import { site } from "@/content/site";
import type { Faq } from "@/content/types";

/**
 * Page upgrades for the Manor hub and the Pflugerville heating pages.
 * Every linked subpage slug below is a location service page that exists
 * (/service-areas/<city>/<service>). Offer prices match the published specials:
 * $69 AC tune-up, $99/yr club membership, $500 off a new system replacement.
 */

export const MANOR_CTA = "Call (512) 866-4585 or book your $69 tune-up";
export const PFLUGERVILLE_HEATING_CTA =
  "Heat pump down? Call (512) 866-4585 for heating repair or a free replacement quote.";

export const manorServices: { slug: string; title: string; body: string }[] = [
  {
    slug: "ac-repair",
    title: "AC repair",
    body: "Cooling that stops, short-cycles, or blows warm air in a Manor summer gets a diagnosis first. We find the failed part, quote the repair, and start only after you approve the price.",
  },
  {
    slug: "ac-installation",
    title: "Replacement and installation",
    body: "When a repair is unsafe or a poor spend, we quote a replacement sized for the house, with the ducts and returns checked so the new system does not repeat the old problem.",
  },
  {
    slug: "furnace-repair",
    title: "Furnace repair",
    body: "Manor homes with gas heat can lose it on the first cold night. We check the igniter, flame sensor, and safety controls, and tell you plainly if the furnace is worth repairing.",
  },
  {
    slug: "furnace-replacement",
    title: "Furnace replacement",
    body: "A furnace with a cracked heat exchanger or repeated major failures is quoted as a replacement, matched to the coil and blower it shares with the air conditioner.",
  },
  {
    slug: "heat-pumps",
    title: "Heat pumps",
    body: "Many newer Manor homes heat with a heat pump and electric backup strips. We check heating and cooling modes, defrost, and the backup heat settings.",
  },
];

/** All 12 Manor service pages, in the order shown in the directory. */
export const manorServiceDirectory: { slug: string; label: string }[] = [
  { slug: "ac-repair", label: "AC Repair" },
  { slug: "ac-installation", label: "AC Installation" },
  { slug: "ac-maintenance", label: "AC Maintenance" },
  { slug: "furnace-repair", label: "Furnace Repair" },
  { slug: "furnace-replacement", label: "Furnace Replacement" },
  { slug: "heat-pumps", label: "Heat Pumps" },
  { slug: "ductless-mini-splits", label: "Ductless Mini-Splits" },
  { slug: "indoor-air-quality", label: "Indoor Air Quality" },
  { slug: "duct-services", label: "Air Duct Services" },
  { slug: "maintenance-plans", label: "Maintenance Plans" },
  { slug: "home-sale-inspections", label: "Home Sale Inspections" },
  { slug: "commercial-hvac", label: "Commercial HVAC" },
];

export const offers = {
  tuneUp: {
    price: "$69",
    title: "AC tune-up",
    body: "A seasonal check of the cooling system before it has to carry a Texas summer.",
  },
  club: {
    price: "$99/yr",
    title: "Club membership",
    body: "Per home, per year. Two tune-ups a year and priority scheduling for members.",
  },
  replacement: {
    price: "$500 off",
    title: "New system replacement",
    body: "Off a full system replacement, with options and the price in writing before any work starts.",
  },
} as const;

export const manorFaqs: Faq[] = [
  {
    q: "How much does HVAC service cost in Manor?",
    a: "It depends on the system and the problem. Current specials include a $69 AC tune-up, club membership at $99 per year per home, and $500 off a new system replacement. Repairs and replacements are quoted after we see the equipment, and a free quote gives you the exact price in writing before any work starts.",
  },
  {
    q: "Can you come out the same day in Manor?",
    a: `Call ${site.phoneDisplay} and tell us what the system is doing. We schedule Manor with East Austin and Pflugerville and fit in same-day visits when the schedule allows. We confirm your arrival window when we book the visit, and we tell you if it changes.`,
  },
  {
    q: "Should I repair or replace my system in Manor?",
    a: "Start with the repair question. If the fix is safe and the system has useful life left, repair is usually the better spend. Replacement makes sense when the repair is unsafe, the same major part keeps failing, or the system is near the end of its life. In newer Manor homes such as ShadowGlen and Lagos, check whether a builder warranty still covers the equipment before paying for a repair. We show you both options with prices so you can decide.",
  },
];

export const pflugervilleHeatingTeasers = [
  {
    slug: "heat-pumps",
    title: "Heat pump repair and replacement",
    body: "Many Pflugerville homes heat with a heat pump. For repairs, backup heat, and replacement options, see",
    linkLabel: "heat pumps in Pflugerville",
  },
  {
    slug: "furnace-replacement",
    title: "Furnace replacement",
    body: "If your Pflugerville home has a gas furnace that is unsafe or no longer worth repairing, see",
    linkLabel: "furnace replacement in Pflugerville",
  },
] as const;


type CostCopy = {
  intro: string;
  factors: string[];
  options: string[];
};

export const pflugervilleReplacementCost: Record<string, CostCopy> = {
  "heat-pumps": {
    intro:
      "There is no single price for a heat pump replacement in Pflugerville. The cost depends on the house and the equipment already in it. A free quote gives you the exact price in writing.",
    factors: [
      "The size of the system the house needs, based on its square footage, insulation, and windows",
      "Efficiency level and equipment features",
      "Whether the indoor air handler matches the new outdoor unit",
      "Duct condition, including kinked or undersized flex in the attic",
      "Electrical work, the thermostat, and backup heat strips",
      "Access to the attic, closet, or outdoor unit",
    ],
    options: [
      "Repair the current heat pump when the fix is safe and sensible",
      "Replace the outdoor unit and match it to the existing air handler",
      "Replace the full system, indoor and outdoor, when the match is wrong or both are old",
      "Correct duct or backup heat problems at the same time, quoted as separate lines",
    ],
  },
  "furnace-replacement": {
    intro:
      "Furnace replacement cost in Pflugerville depends on the furnace, the cooling system it shares parts with, and the house. A free quote gives you the exact price in writing. If your home is all-electric with no gas service, a heat pump is usually the right replacement, and we quote that instead.",
    factors: [
      "Furnace size and efficiency, including whether a high-efficiency model needs a new vent and drain",
      "Whether the evaporator coil should be replaced with the furnace",
      "Gas line, venting, and flue condition",
      "Blower size and duct capacity",
      "Thermostat and electrical compatibility",
    ],
    options: [
      "Repair the current furnace when it is safe and worth keeping",
      "Replace the furnace only, keeping a compatible cooling coil",
      "Replace the furnace and coil together for a matched system",
      "Switch to a heat pump if the house is a better fit for electric heat",
    ],
  },
};

export const pflugervilleBackupHeatFaq: Faq = {
  q: "What happens to heat in an all-electric Pflugerville home if the heat pump goes down?",
  a: "Most all-electric homes have electric backup heat strips in the air handler. If the heat pump stops working, or cannot keep up in a hard freeze, the strips can usually keep the house warm. They use a lot more electricity, so a winter bill can jump if they run all the time. If the strips are not working either, the house has no heat. Call us, and we will check the heat pump, the backup strips, and the thermostat settings that decide when the strips turn on.",
};

/**
 * Pflugerville-only wording. Shared service copy names both metros
 * ("Dallas–Fort Worth and Greater Austin"); on Pflugerville pages it should
 * name Pflugerville and Greater Austin only. Other cities are returned unchanged.
 */
export function pflugervilleText(citySlug: string, text: string) {
  if (citySlug !== "pflugerville") return text;
  return text
    .replace(/Dallas(?:–|-|—| )Fort Worth and Greater Austin/g, "Pflugerville and Greater Austin")
    .replace(
      /Many Dallas(?:–|-|—| )Fort Worth homes already have gas/g,
      "Many homes in other parts of Texas already have gas",
    );
}

export function pflugervilleFaqs<T extends Faq>(citySlug: string, faqs: T[]): T[] {
  if (citySlug !== "pflugerville") return faqs;
  return faqs.map((faq) => ({
    ...faq,
    q: pflugervilleText(citySlug, faq.q),
    a: pflugervilleText(citySlug, faq.a),
  }));
}
