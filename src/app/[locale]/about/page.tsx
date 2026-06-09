import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Target, Eye, ShieldCheck, Sparkles, Users2, RefreshCw } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { teamMembers } from "@/lib/data/team";
import type { Locale } from "@/i18n/routing";

const valueIcons = [ShieldCheck, Sparkles, Users2, RefreshCw];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "About" });

  return {
    title: t("hero.title"),
    description: t("hero.subtitle"),
    alternates: { canonical: "/about" },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations({ locale, namespace: "About" });

  const valueKeys = ["value1", "value2", "value3", "value4"] as const;

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-navy py-24 text-white sm:py-32">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2400&auto=format&fit=crop"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/60 to-navy" />
        </div>
        <Container className="max-w-3xl text-center mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold">
            {t("hero.eyebrow")}
          </span>
          <h1 className="mt-5 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {t("hero.title")}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
            {t("hero.subtitle")}
          </p>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1400&auto=format&fit=crop"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold">
              <span className="h-px w-8 bg-gold" aria-hidden />
              {t("story.eyebrow")}
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {t("story.title")}
            </h2>
            <div className="mt-5 flex flex-col gap-4 text-base leading-relaxed text-foreground/70">
              <p>{t("story.paragraph1")}</p>
              <p>{t("story.paragraph2")}</p>
              <p>{t("story.paragraph3")}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-border-color bg-background p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold">
              <Target className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-foreground">{t("missionVision.missionTitle")}</h3>
            <p className="mt-3 text-base leading-relaxed text-foreground/70">
              {t("missionVision.missionText")}
            </p>
          </div>
          <div className="rounded-2xl border border-border-color bg-background p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold">
              <Eye className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-foreground">{t("missionVision.visionTitle")}</h3>
            <p className="mt-3 text-base leading-relaxed text-foreground/70">
              {t("missionVision.visionText")}
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading align="center" title={t("values.title")} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valueKeys.map((key, index) => {
              const Icon = valueIcons[index];
              return (
                <div key={key} className="rounded-2xl border border-border-color bg-surface p-6 text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {t(`values.${key}Title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/60">
                    {t(`values.${key}Text`)}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeading
            align="center"
            eyebrow={t("team.eyebrow")}
            title={t("team.title")}
            subtitle={t("team.subtitle")}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="overflow-hidden rounded-2xl border border-border-color bg-background text-center shadow-sm"
              >
                <div className="relative aspect-square w-full">
                  <Image src={member.image} alt={member.name} fill sizes="320px" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-foreground">{member.name}</h3>
                  <p className="mt-1 text-sm text-gold">{member.role[loc]}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
