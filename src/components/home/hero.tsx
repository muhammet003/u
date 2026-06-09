"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowRight, ArrowLeft, Search } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const stats = ["stat1", "stat2", "stat3", "stat4"] as const;

export function Hero() {
  const t = useTranslations("Home.hero");
  const [query, setQuery] = React.useState("");

  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2400&auto=format&fit=crop"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/80 to-navy" />
      </div>

      <Container className="relative flex min-h-[88vh] flex-col justify-center gap-10 py-28">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold">
            {t("eyebrow")}
          </span>
          <h1 className="mt-5 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            {t("subtitle")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/properties" className={cn(buttonVariants({ variant: "primary", size: "lg" }))}>
              {t("ctaPrimary")}
              <ArrowRight className="h-4 w-4 rtl:hidden" />
              <ArrowLeft className="hidden h-4 w-4 rtl:inline-block" />
            </Link>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/30 text-white hover:border-gold hover:text-gold"
              )}
            >
              {t("ctaSecondary")}
            </Link>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          onSubmit={(e) => e.preventDefault()}
          className="flex w-full max-w-2xl items-center gap-2 rounded-full border border-white/15 bg-white/10 p-2 backdrop-blur-md"
        >
          <Search className="ms-3 h-5 w-5 shrink-0 text-white/50" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="h-11 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/45"
          />
          <Link
            href={{ pathname: "/properties", query: query ? { q: query } : undefined }}
            className={cn(buttonVariants({ variant: "primary", size: "md" }), "shrink-0")}
          >
            {t("ctaPrimary")}
          </Link>
        </motion.form>

        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat}>
              <dt className="text-2xl font-bold text-gold sm:text-3xl">{t(`${stat}Value`)}</dt>
              <dd className="mt-1 text-xs uppercase tracking-wide text-white/55 sm:text-sm">
                {t(`${stat}Label`)}
              </dd>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
