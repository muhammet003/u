"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { BedDouble, Bath, MapPin, Maximize } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import type { Property } from "@/types";

export function PropertyCard({ property, index = 0 }: { property: Property; index?: number }) {
  const locale = useLocale() as "tr" | "ar";
  const t = useTranslations("Common");
  const tTypes = useTranslations("Properties.types");

  return (
    <Link
      href={`/properties/${property.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border-color bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={property.images[0]}
          alt={property.title[locale]}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-3 top-3 flex items-center justify-between">
          <Badge variant="gold">{t(property.status)}</Badge>
          {property.featured ? <Badge variant="default">{t("featured")}</Badge> : <span />}
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent p-4">
          <p className="text-xl font-bold text-white">
            {formatPrice(property.price, locale)} {t("currency")}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gold">
          <MapPin className="h-3.5 w-3.5" />
          {property.district[locale]}, {property.city[locale]}
        </div>
        <h3 className="text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-gold">
          {property.title[locale]}
        </h3>
        <p className="text-sm text-foreground/60">{tTypes(property.type)}</p>

        <div className="mt-auto flex items-center gap-4 border-t border-border-color pt-4 text-sm text-foreground/70">
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-gold" />
            {property.rooms} {t("rooms")}
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-gold" />
            {property.bathrooms} {t("bathrooms")}
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize className="h-4 w-4 text-gold" />
            {property.area} {t("perM2")}
          </span>
        </div>
      </div>
    </Link>
  );
}
