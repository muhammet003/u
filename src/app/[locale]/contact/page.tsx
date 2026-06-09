import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/shared/contact-form";
import { LocationMap } from "@/components/shared/location-map";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Contact" });

  return {
    title: t("hero.title"),
    description: t("hero.subtitle"),
    alternates: { canonical: "/contact" },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Contact" });
  const tInfo = await getTranslations({ locale, namespace: "Contact.info" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });

  const infoCards = [
    { icon: MapPin, label: tInfo("officeTitle"), value: tInfo("address"), dir: undefined as "ltr" | undefined },
    { icon: Phone, label: tInfo("phoneLabel"), value: "+90 500 123 45 67", dir: "ltr" as const, href: `tel:${siteConfig.phone}` },
    { icon: Mail, label: tInfo("emailLabel"), value: siteConfig.email, dir: "ltr" as const, href: `mailto:${siteConfig.email}` },
    { icon: Clock, label: tInfo("hoursLabel"), value: tInfo("hoursValue"), dir: undefined },
  ];

  return (
    <div>
      <section className="bg-navy py-20 text-white sm:py-24">
        <Container className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold">
            {t("hero.eyebrow")}
          </span>
          <h1 className="mt-5 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {t("hero.title")}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">{t("hero.subtitle")}</p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {infoCards.map((card, index) => {
            const content = (
              <>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold">
                  <card.icon className="h-6 w-6" />
                </span>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-foreground/50">
                  {card.label}
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-foreground" dir={card.dir}>
                  {card.value}
                </p>
              </>
            );

            return card.href ? (
              <a
                key={index}
                href={card.href}
                className="rounded-2xl border border-border-color bg-surface p-6 transition-colors hover:border-gold/50"
              >
                {content}
              </a>
            ) : (
              <div key={index} className="rounded-2xl border border-border-color bg-surface p-6">
                {content}
              </div>
            );
          })}
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">{t("form.title")}</h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground/60">{t("form.subtitle")}</p>
            <ContactForm className="mt-8" />

            <a
              href={`https://wa.me/905001234567?text=${encodeURIComponent(tCommon("whatsapp"))}`}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "primary", size: "lg" }),
                "mt-6 w-full bg-[#25D366] text-white hover:bg-[#1ebe5a]"
              )}
            >
              <MessageCircle className="h-5 w-5" />
              {tCommon("whatsapp")}
            </a>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">{tInfo("mapTitle")}</h2>
            <div className="mt-6">
              <LocationMap lat={siteConfig.geo.latitude} lng={siteConfig.geo.longitude} label={tInfo("officeTitle")} />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
