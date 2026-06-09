import type { Metadata } from "next";
import { TrendingUp } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { LandCard } from "@/components/land/land-card";
import { landListings } from "@/lib/data/land";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Land" });

  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: { canonical: "/land" },
  };
}

export default async function LandPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Land" });

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {landListings.map((land, index) => (
            <LandCard key={land.id} land={land} index={index} />
          ))}
        </div>

        <div className="mt-20 grid items-center gap-10 rounded-3xl border border-border-color bg-surface p-8 lg:grid-cols-[auto_1fr] lg:p-12">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/10 text-gold">
            <TrendingUp className="h-8 w-8" />
          </span>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {t("investmentTitle")}
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-foreground/70">
              {t("investmentText")}
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
