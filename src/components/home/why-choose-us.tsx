"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  MapPinned,
  ShieldCheck,
  Scale,
  TrendingUp,
  Languages,
  HeartHandshake,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const items = [
  { key: "item1", icon: MapPinned },
  { key: "item2", icon: ShieldCheck },
  { key: "item3", icon: Scale },
  { key: "item4", icon: TrendingUp },
  { key: "item5", icon: Languages },
  { key: "item6", icon: HeartHandshake },
] as const;

export function WhyChooseUs() {
  const t = useTranslations("Home.whyChooseUs");

  return (
    <section className="bg-navy py-20 text-white sm:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="[&_h2]:text-white [&_p]:text-white/65"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ key, icon: Icon }, index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.07, ease: "easeOut" }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-gold/40"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-gold">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">{t(`${key}Title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{t(`${key}Text`)}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
