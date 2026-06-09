"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { PropertyCard } from "@/components/properties/property-card";
import { LandCard } from "@/components/land/land-card";
import { cn } from "@/lib/utils";
import type { Property, LandListing } from "@/types";

type Common = {
  namespace: "Home.featuredProperties" | "Home.featuredLand" | "Home.latestProperties";
  href: "/properties" | "/land";
  surface?: boolean;
};

export function PropertyShowcase(
  props: Common & ({ kind: "property"; items: Property[] } | { kind: "land"; items: LandListing[] })
) {
  const { namespace, href, surface, kind, items } = props;
  const t = useTranslations(namespace);

  return (
    <section className={surface ? "bg-surface py-20 sm:py-28" : "py-20 sm:py-28"}>
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
          <Link
            href={href}
            className={cn(buttonVariants({ variant: "outline", size: "md" }), "shrink-0")}
          >
            {t("cta")}
            <ArrowRight className="h-4 w-4 rtl:hidden" />
            <ArrowLeft className="hidden h-4 w-4 rtl:inline-block" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
            >
              {kind === "property" ? (
                <PropertyCard property={item as Property} index={index} />
              ) : (
                <LandCard land={item as LandListing} index={index} />
              )}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
