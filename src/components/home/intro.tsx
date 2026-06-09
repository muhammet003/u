"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ShieldCheck, Compass, Handshake, ArrowRight, ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const points = [
  { key: "point1", icon: ShieldCheck },
  { key: "point2", icon: Compass },
  { key: "point3", icon: Handshake },
] as const;

export function Intro() {
  const t = useTranslations("Home.intro");
  const tHero = useTranslations("Home.hero");

  return (
    <section className="py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -start-6 hidden w-56 rounded-2xl border border-border-color bg-background p-5 shadow-xl shadow-navy/10 sm:block">
            <p className="text-3xl font-bold text-gold">{tHero("stat1Value")}</p>
            <p className="mt-1 text-sm text-foreground/60">{tHero("stat1Label")}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold">
            <span className="h-px w-8 bg-gold" aria-hidden />
            {t("eyebrow")}
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-foreground/70">{t("text")}</p>

          <div className="mt-8 flex flex-col gap-5">
            {points.map(({ key, icon: Icon }) => (
              <div key={key} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{t(`${key}Title`)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/60">{t(`${key}Text`)}</p>
                </div>
              </div>
            ))}
          </div>

          <Link href="/about" className={cn(buttonVariants({ variant: "secondary", size: "md" }), "mt-8 inline-flex")}>
            {t("ctaLabel")}
            <ArrowRight className="h-4 w-4 rtl:hidden" />
            <ArrowLeft className="hidden h-4 w-4 rtl:inline-block" />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
