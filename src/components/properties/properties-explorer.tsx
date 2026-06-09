"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PropertyCard } from "./property-card";
import { formatPrice } from "@/lib/utils";
import type { Property, PropertyStatus, PropertyType } from "@/types";

const PRICE_MIN = 0;
const PRICE_MAX = 35_000_000;

const propertyTypes: PropertyType[] = ["apartment", "villa", "residence", "office", "shop"];
const statuses: PropertyStatus[] = ["new", "resale"];
const roomOptions = [1, 2, 3, 4, 5];

export function PropertiesExplorer({ properties }: { properties: Property[] }) {
  const locale = useLocale() as "tr" | "ar";
  const t = useTranslations("Properties");
  const tFilters = useTranslations("Properties.filters");
  const tTypes = useTranslations("Properties.types");
  const tCommon = useTranslations("Common");

  const [search, setSearch] = React.useState("");
  const [city, setCity] = React.useState<string>("all");
  const [type, setType] = React.useState<string>("all");
  const [status, setStatus] = React.useState<string>("all");
  const [rooms, setRooms] = React.useState<string>("all");
  const [maxPrice, setMaxPrice] = React.useState(PRICE_MAX);
  const [showFilters, setShowFilters] = React.useState(false);

  const cities = React.useMemo(() => {
    const set = new Map<string, string>();
    properties.forEach((p) => set.set(p.city.tr, p.city[locale]));
    return Array.from(set.entries());
  }, [properties, locale]);

  const filtered = React.useMemo(() => {
    return properties.filter((property) => {
      if (city !== "all" && property.city.tr !== city) return false;
      if (type !== "all" && property.type !== type) return false;
      if (status !== "all" && property.status !== status) return false;
      if (rooms !== "all" && property.rooms !== Number(rooms)) return false;
      if (property.price > maxPrice) return false;
      if (search.trim()) {
        const query = search.trim().toLowerCase();
        const haystack = [
          property.title.tr,
          property.title.ar,
          property.city.tr,
          property.city.ar,
          property.district.tr,
          property.district.ar,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [properties, city, type, status, rooms, maxPrice, search]);

  function resetFilters() {
    setSearch("");
    setCity("all");
    setType("all");
    setStatus("all");
    setRooms("all");
    setMaxPrice(PRICE_MAX);
  }

  const selectClasses =
    "h-11 w-full rounded-xl border border-border-color bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-gold";

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-2xl border border-border-color bg-surface p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-4 h-4 w-4 text-foreground/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={tFilters("search")}
              className="h-12 w-full rounded-xl border border-border-color bg-background ps-11 pe-4 text-sm text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:border-gold"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border-color px-5 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold sm:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            {tCommon("filters")}
          </button>
        </div>

        <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-5 ${showFilters ? "grid" : "hidden sm:grid"}`}>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-foreground/60">
              {tFilters("city")}
            </label>
            <select className={selectClasses} value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="all">{tFilters("anyCity")}</option>
              {cities.map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-foreground/60">
              {tFilters("type")}
            </label>
            <select className={selectClasses} value={type} onChange={(e) => setType(e.target.value)}>
              <option value="all">{tFilters("anyType")}</option>
              {propertyTypes.map((option) => (
                <option key={option} value={option}>
                  {tTypes(option)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-foreground/60">
              {tFilters("status")}
            </label>
            <select className={selectClasses} value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="all">{tFilters("anyStatus")}</option>
              {statuses.map((option) => (
                <option key={option} value={option}>
                  {tCommon(option)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-foreground/60">
              {tFilters("rooms")}
            </label>
            <select className={selectClasses} value={rooms} onChange={(e) => setRooms(e.target.value)}>
              <option value="all">{tFilters("anyRooms")}</option>
              {roomOptions.map((option) => (
                <option key={option} value={option}>
                  {option} {tCommon("rooms")}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-foreground/60">
              <span>{tFilters("priceRange")}</span>
              <span className="normal-case text-gold">
                {formatPrice(maxPrice, locale)} {tCommon("currency")}
              </span>
            </label>
            <input
              type="range"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={500000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="mt-3 h-11 w-full accent-gold"
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-foreground/60">{t("resultsCount", { count: filtered.length })}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/60 transition-colors hover:text-gold"
          >
            <X className="h-3.5 w-3.5" />
            {tFilters("reset")}
          </button>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-border-color p-16 text-center text-foreground/55">
          {tCommon("noResults")}
        </div>
      )}
    </div>
  );
}
