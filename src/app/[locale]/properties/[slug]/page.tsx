import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  BedDouble,
  Bath,
  Maximize,
  Building,
  Layers,
  CalendarDays,
  MapPin,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Gallery } from "@/components/properties/gallery";
import { ContactForm } from "@/components/shared/contact-form";
import { LocationMap } from "@/components/shared/location-map";
import { PropertyCard } from "@/components/properties/property-card";
import { buttonVariants } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
import { getPropertyBySlug, getSimilarProperties, properties } from "@/lib/data/properties";
import { propertyJsonLd, siteConfig } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return {};

  const loc = locale as Locale;
  const title = property.title[loc];
  const description = property.description[loc].slice(0, 160);

  return {
    title,
    description,
    alternates: { canonical: `/properties/${slug}` },
    openGraph: {
      title,
      description,
      images: [{ url: property.images[0], width: 1200, height: 800, alt: title }],
    },
  };
}

export default async function PropertyDetailsPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;

  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const t = await getTranslations({ locale, namespace: "PropertyDetails" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const tTypes = await getTranslations({ locale, namespace: "Properties.types" });

  const similar = getSimilarProperties(property);
  const url = `${siteConfig.url}/${locale}/properties/${slug}`;

  const specs = [
    { icon: Building, label: t("specs.type"), value: tTypes(property.type) },
    { icon: CheckCircle2, label: t("specs.status"), value: tCommon(property.status) },
    { icon: BedDouble, label: t("specs.rooms"), value: property.rooms },
    { icon: Bath, label: t("specs.bathrooms"), value: property.bathrooms },
    { icon: Maximize, label: t("specs.area"), value: `${property.area} ${tCommon("perM2")}` },
    ...(property.floor !== undefined
      ? [{ icon: Layers, label: t("specs.floor"), value: property.floor }]
      : []),
    ...(property.yearBuilt !== undefined
      ? [{ icon: CalendarDays, label: t("specs.yearBuilt"), value: property.yearBuilt }]
      : []),
    { icon: MapPin, label: t("specs.district"), value: property.district[loc] },
  ];

  const whatsappHref = `https://wa.me/905001234567?text=${encodeURIComponent(
    `${t("askWhatsApp")}: ${property.title[loc]} (${url})`
  )}`;

  return (
    <div className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            propertyJsonLd({
              name: property.title[loc],
              description: property.description[loc],
              image: property.images,
              url,
              price: property.price,
              locale,
            })
          ),
        }}
      />

      <Container>
        <div className="flex flex-wrap items-center gap-3 text-sm text-foreground/55">
          <MapPin className="h-4 w-4 text-gold" />
          <span>
            {property.district[loc]}, {property.city[loc]}
          </span>
          <span className="text-foreground/30">/</span>
          <Badge variant="gold">{tCommon(property.status)}</Badge>
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h1 className="max-w-3xl text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {property.title[loc]}
          </h1>
          <p className="text-2xl font-bold text-gold sm:text-3xl">
            {formatPrice(property.price, loc)} {tCommon("currency")}
          </p>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="flex flex-col gap-12">
            <Gallery images={property.images} alt={property.title[loc]} />

            <section>
              <h2 className="text-xl font-bold text-foreground">{t("description")}</h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/70">
                {property.description[loc]}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground">{t("specifications")}</h2>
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
              <h2 className="text-xl font-bold text-foreground">{t("amenities")}</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {property.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-2.5 text-sm text-foreground/75">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                    {amenity[loc]}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground">{t("location")}</h2>
              <div className="mt-5">
                <LocationMap lat={property.lat} lng={property.lng} label={property.title[loc]} />
              </div>
            </section>
          </div>

          <aside className="flex flex-col gap-6">
            <div className="rounded-2xl border border-border-color bg-surface p-6">
              <h2 className="text-lg font-bold text-foreground">{t("form.title")}</h2>
              <p className="mt-1.5 text-sm text-foreground/60">{t("form.subtitle")}</p>
              <ContactForm
                className="mt-6"
                defaultMessage={`${t("askWhatsApp")}: ${property.title[loc]}`}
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

            <div className="overflow-hidden rounded-2xl border border-border-color">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={property.images[1] ?? property.images[0]}
                  alt={property.title[loc]}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </aside>
        </div>

        {similar.length > 0 ? (
          <section className="mt-20">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {t("similarProperties")}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((item, index) => (
                <PropertyCard key={item.id} property={item} index={index} />
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </div>
  );
}
