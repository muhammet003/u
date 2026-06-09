"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/data/team";

export function Testimonials() {
  const locale = useLocale() as "tr" | "ar";
  const t = useTranslations("Home.testimonials");

  return (
    <section className="bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.id}
              className="flex flex-col gap-4 rounded-2xl border border-border-color bg-background p-6 shadow-sm"
            >
              <Quote className="h-7 w-7 text-gold/50" />
              <blockquote className="flex-1 text-sm leading-relaxed text-foreground/75">
                “{testimonial.quote[locale]}”
              </blockquote>
              <div className="flex items-center gap-1 text-gold">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <figcaption className="flex items-center gap-3 border-t border-border-color pt-4">
                <span className="relative h-11 w-11 overflow-hidden rounded-full">
                  <Image src={testimonial.image} alt={testimonial.name} fill sizes="48px" className="object-cover" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-foreground">{testimonial.name}</span>
                  <span className="block text-xs text-foreground/55">{testimonial.location[locale]}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
