import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Maximize, Tag, MapPin, Banknote, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Gallery } from "@/components/properties/gallery";
import { ContactForm } from "@/components/shared/contact-form";
import { LocationMap } from "@/components/shared/location-map";
import { LandCard } from "@/components/land/land-card";
import { buttonVariants } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
import { getLandBySlug, landListings } from "@/lib/data/land";
import { propertyJsonLd, siteConfig } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return landListings.map((land) => ({ slug: land.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const land = getLandBySlug(slug);
  if (!land) return {};

  const loc = locale as Locale;
  const title = land.title[loc];
  const description = land.description[loc].slice(0, 160);

  return {
    title,
    description,
    alternates: { canonical: `/land/${slug}` },
    openGraph: {
      title,
      description,
      images: [{ url: land.images[0], width: 1200, height: 800, alt: title }],
    },
  };
}

export default async function LandDetailsPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;

  const land = getLandBySlug(slug);
  if (!land) notFound();

  const t = await getTranslations({ locale, namespace: "Land" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const tZoning = await getTranslations({ locale, namespace: "Land.zoningTypes" });

  const url = `${siteConfig.url}/${locale}/land/${slug}`;
  const others = landListings.filter((item) => item.id !== land.id).slice(0, 3);

  const specs = [
    { icon: Maximize, label: t("specs.area"), value: `${land.area} ${tCommon("perM2")}` },
    { icon: Tag, label: t("specs.zoning"), value: tZoning(land.zoning) },
    { icon: MapPin, label: t("specs.district"), value: land.district[loc] },
    {
      icon: Banknote,
      label: t("specs.pricePerM2"),
      value: `${formatPrice(land.pricePerM2, loc)} ${tCommon("currency")}`,
    },
  ];

  const whatsappHref = `https://wa.me/905001234567?text=${encodeURIComponent(
    `${tCommon("whatsapp")}: ${land.title[loc]} (${url})`
  )}`;

  return (
    <div className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            propertyJsonLd({
              name: land.title[loc],
              description: land.description[loc],
              image: land.images,
              url,
              price: land.price,
              locale,
            })
          ),
        }}
      />

      <Container>
        <div className="flex flex-wrap items-center gap-3 text-sm text-foreground/55">
          <MapPin className="h-4 w-4 text-gold" />
          <span>
            {land.district[loc]}, {land.city[loc]}
          </span>
          <span className="text-foreground/30">/</span>
          <Badge variant="gold">{tZoning(land.zoning)}</Badge>
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h1 className="max-w-3xl text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {land.title[loc]}
          </h1>
          <p className="text-2xl font-bold text-gold sm:text-3xl">
            {formatPrice(land.price, loc)} {tCommon("currency")}
          </p>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="flex flex-col gap-12">
            <Gallery images={land.images} alt={land.title[loc]} />

            <section>
              <h2 className="text-xl font-bold text-foreground">{tCommon("forSale")}</h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/70">{land.description[loc]}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground">{tCommon("propertyType")}</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {specs.map((spec, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-xl border border-border-color bg-surface px-4 py-3"
                  >
                    <spec.icon className="h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="text-xs uppercase tracking-wide text-foreground/50">{spec.label}</p>
                      <p className="text-sm font-semibold text-foreground">{spec.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground">{tCommon("city")}</h2>
              <div className="mt-5">
                <LocationMap lat={land.lat} lng={land.lng} label={land.title[loc]} />
              </div>
            </section>
          </div>

          <aside className="flex flex-col gap-6">
            <div className="rounded-2xl border border-border-color bg-surface p-6">
              <h2 className="text-lg font-bold text-foreground">{t("viewDetails")}</h2>
              <p className="mt-1.5 text-sm text-foreground/60">{tCommon("contactUs")}</p>
              <ContactForm
                className="mt-6"
                defaultMessage={`${tCommon("whatsapp")}: ${land.title[loc]}`}
              />
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "primary", size: "lg" }),
                "w-full bg-[#25D366] text-white hover:bg-[#1ebe5a]"
              )}
            >
              <MessageCircle className="h-5 w-5" />
              {tCommon("whatsapp")}
            </a>
          </aside>
        </div>

        {others.length > 0 ? (
          <section className="mt-20">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">{t("title")}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((item, index) => (
                <LandCard key={item.id} land={item} index={index} />
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </div>
  );
}
