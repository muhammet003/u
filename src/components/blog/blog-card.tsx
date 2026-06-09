"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Clock, ArrowRight, ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import type { BlogPost } from "@/types";

export function BlogCard({ post, index = 0 }: { post: BlogPost; index?: number }) {
  const locale = useLocale() as "tr" | "ar";
  const t = useTranslations("Blog");
  const tCategories = useTranslations("Blog.categories");
  const tCommon = useTranslations("Common");

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border-color bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src={post.image}
          alt={post.title[locale]}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute start-3 top-3">
          <Badge variant="gold">{tCategories(post.category)}</Badge>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-1.5 text-xs text-foreground/50">
          <Clock className="h-3.5 w-3.5" />
          {t("readTime", { minutes: post.readMinutes })}
        </div>
        <h3 className="text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-gold">
          {post.title[locale]}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-foreground/60">{post.excerpt[locale]}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
          {tCommon("readMore")}
          <ArrowRight className="h-4 w-4 rtl:hidden" />
          <ArrowLeft className="hidden h-4 w-4 rtl:inline-block" />
        </span>
      </div>
    </Link>
  );
}
