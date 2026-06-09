import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(value: number, locale: string) {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "tr-TR", {
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number, locale: string) {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "tr-TR").format(
    value
  );
}
