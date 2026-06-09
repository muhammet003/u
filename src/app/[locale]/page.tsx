import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/hero";
import { Intro } from "@/components/home/intro";
import { PropertyShowcase } from "@/components/home/property-showcase";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { Testimonials } from "@/components/home/testimonials";
import { CTASection } from "@/components/home/cta-section";
import { FAQ } from "@/components/home/faq";
import { getFeaturedProperties, getLatestProperties } from "@/lib/data/properties";
import { getFeaturedLand } from "@/lib/data/land";
import { faqJsonLd, organizationJsonLd } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/" },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Home.faq" });
  const faqKeys = ["q1", "q2", "q3", "q4", "q5"] as const;
  const faqItems = faqKeys.map((key, index) => ({
    question: t(`q${index + 1}` as "q1"),
    answer: t(`a${index + 1}` as "a1"),
  }));

  const featuredProperties = getFeaturedProperties();
  const featuredLand = getFeaturedLand();
  const latestProperties = getLatestProperties(6);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqItems)) }}
      />

      <Hero />
      <Intro />
      <PropertyShowcase
        kind="property"
        namespace="Home.featuredProperties"
        href="/properties"
        items={featuredProperties}
      />
      <PropertyShowcase
        kind="land"
        namespace="Home.featuredLand"
        href="/land"
        items={featuredLand}
        surface
      />
      <WhyChooseUs />
      <PropertyShowcase
        kind="property"
        namespace="Home.latestProperties"
        href="/properties"
        items={latestProperties}
      />
      <Testimonials />
      <CTASection />
      <FAQ />
    </>
  );
}
