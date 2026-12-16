import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { ManorBottomCta, PflugervilleHeatingCtaBand } from "@/components/LocalUpgrades";
import { CityArticle } from "@/components/CityArticle";
import { JsonLd } from "@/components/JsonLd";
import { cities, getCity } from "@/content/cities";
import { manorFaqs } from "@/content/local-upgrades";
import { site } from "@/content/site";
import { cityFaqs } from "@/lib/content";
import { cityPath } from "@/lib/paths";
import { faqSchema, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  return pageMeta({
    title: `HVAC Service in ${city.name}, TX`,
    description: `${city.signature} Home Ranger Services repairs, maintains, and replaces heating and cooling systems in ${city.name}, ${city.county} County.`,
    path: cityPath(city.slug),
  });
}

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();
  const faqs = city.slug === "manor" ? [...cityFaqs(city), ...manorFaqs] : cityFaqs(city);

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      {city.slug === "manor" ? (
        <>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "HVACBusiness",
              "@id": `${site.url}${cityPath(city.slug)}#business`,
              name: site.name,
              url: site.url,
              telephone: site.phoneSchema,
              email: site.email,
              areaServed: {
                "@type": "City",
                name: "Manor",
                containedInPlace: { "@type": "State", name: "Texas" },
              },
            }}
          />
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "Service",
              name: "HVAC Repair & Replacement in Manor, TX",
              serviceType: "HVAC repair and replacement",
              description: `Heating and cooling repair, maintenance, and replacement in Manor, ${city.county} County, Texas.`,
              areaServed: {
                "@type": "City",
                name: "Manor",
                containedInPlace: { "@type": "State", name: "Texas" },
              },
              provider: {
                "@type": "HVACBusiness",
                "@id": `${site.url}${cityPath(city.slug)}#business`,
                name: site.name,
                url: site.url,
                telephone: site.phoneSchema,
                email: site.email,
              },
              url: `${site.url}${cityPath(city.slug)}`,
            }}
          />
        </>
      ) : null}
      <CityArticle city={city} />
      {city.slug === "manor" ? (
        <ManorBottomCta />
      ) : city.slug === "pflugerville" ? (
        <PflugervilleHeatingCtaBand />
      ) : (
        <CtaBand title={`Book a visit in ${city.name}`} body={city.responseNote} />
      )}
    </>
  );
}
