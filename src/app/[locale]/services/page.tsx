import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  Building2,
  MapPinned,
  TrendingUp,
  ClipboardList,
  Scale,
  BadgeCheck,
  MessageSquareText,
  Search,
  MapPin,
  FileSignature,
  KeyRound,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const serviceItems = [
  { key: "sales", icon: Building2 },
  { key: "land", icon: MapPinned },
  { key: "investment", icon: TrendingUp },
  { key: "management", icon: ClipboardList },
  { key: "legal", icon: Scale },
  { key: "citizenship", icon: BadgeCheck },
] as const;

const processSteps = [
  { key: "step1", icon: MessageSquareText },
  { key: "step2", icon: Search },
  { key: "step3", icon: MapPin },
  { key: "step4", icon: FileSignature },
  { key: "step5", icon: KeyRound },
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Services" });

  return {
    title: t("hero.title"),
    description: t("hero.subtitle"),
    alternates: { canonical: "/services" },
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Services" });
  const tItems = await getTranslations({ locale, namespace: "Services.items" });
  const tProcess = await getTranslations({ locale, namespace: "Services.process" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-navy py-24 text-white sm:py-32">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2400&auto=format&fit=crop"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/60 to-navy" />
        </div>
        <Container className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold">
            {t("hero.eyebrow")}
          </span>
          <h1 className="mt-5 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {t("hero.title")}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">{t("hero.subtitle")}</p>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceItems.map(({ key, icon: Icon }) => (
              <div
                key={key}
                className="flex flex-col gap-4 rounded-2xl border border-border-color bg-surface p-7 transition-colors hover:border-gold/50"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-bold text-foreground">{tItems(`${key}.title`)}</h3>
                <p className="text-sm leading-relaxed text-foreground/65">{tItems(`${key}.text`)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeading
            align="center"
            title={tProcess("title")}
            subtitle={tProcess("subtitle")}
          />
          <div className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            <div className="absolute inset-x-0 top-7 hidden h-px bg-border-color lg:block" aria-hidden />
            {processSteps.map(({ key, icon: Icon }, index) => (
              <div key={key} className="relative flex flex-col items-center text-center">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-background text-gold">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="mt-3 text-xs font-semibold uppercase tracking-wide text-gold">
                  0{index + 1}
                </span>
                <h3 className="mt-2 text-base font-semibold text-foreground">{tProcess(`${key}Title`)}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/60">{tProcess(`${key}Text`)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("hero.title")}
          </h2>
          <Link href="/contact" className={cn(buttonVariants({ variant: "primary", size: "lg" }))}>
            {tCommon("contactUs")}
          </Link>
        </Container>
      </section>
    </div>
  );
}
