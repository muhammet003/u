import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Clock, CalendarDays, ArrowRight, ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";
import { blogPosts, getPostBySlug, getRelatedPosts } from "@/lib/data/blog";
import { articleJsonLd, siteConfig } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const loc = locale as Locale;
  const title = post.title[loc];
  const description = post.excerpt[loc];

  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      images: [{ url: post.image, width: 1200, height: 800, alt: title }],
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;

  const post = getPostBySlug(slug);
  if (!post) notFound();

  const t = await getTranslations({ locale, namespace: "Blog" });
  const tCategories = await getTranslations({ locale, namespace: "Blog.categories" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });

  const url = `${siteConfig.url}/${locale}/blog/${slug}`;
  const related = getRelatedPosts(post);

  const dateFormatter = new Intl.DateTimeFormat(loc === "ar" ? "ar-EG" : "tr-TR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({
              title: post.title[loc],
              description: post.excerpt[loc],
              image: post.image,
              url,
              datePublished: post.publishedAt,
              author: post.author,
            })
          ),
        }}
      />

      <Container className="max-w-3xl">
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
          <ArrowRight className="h-4 w-4 rtl:hidden" />
          <ArrowLeft className="hidden h-4 w-4 rtl:inline-block" />
          {tCommon("backToList")}
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Badge variant="gold">{tCategories(post.category)}</Badge>
          <span className="flex items-center gap-1.5 text-sm text-foreground/55">
            <CalendarDays className="h-4 w-4" />
            {dateFormatter.format(new Date(post.publishedAt))}
          </span>
          <span className="flex items-center gap-1.5 text-sm text-foreground/55">
            <Clock className="h-4 w-4" />
            {t("readTime", { minutes: post.readMinutes })}
          </span>
        </div>

        <h1 className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
          {post.title[loc]}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-foreground/65">{post.excerpt[loc]}</p>

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl">
          <Image src={post.image} alt={post.title[loc]} fill sizes="(min-width: 1024px) 768px, 100vw" className="object-cover" priority />
        </div>

        <div className="mt-10 flex flex-col gap-5">
          {post.content.map((paragraph, index) => (
            <p key={index} className="text-base leading-relaxed text-foreground/75">
              {paragraph[loc]}
            </p>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-3 border-t border-border-color pt-6 text-sm text-foreground/60">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-sm font-bold text-gold">
            {post.author.charAt(0)}
          </span>
          <div>
            <p className="font-semibold text-foreground">{post.author}</p>
            <p>{t("publishedOn")}: {dateFormatter.format(new Date(post.publishedAt))}</p>
          </div>
        </div>
      </Container>

      {related.length > 0 ? (
        <Container className="mt-16 max-w-5xl">
          <h2 className="text-xl font-bold text-foreground">{t("relatedPosts")}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/blog/${item.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-border-color bg-surface p-4 transition-colors hover:border-gold/50"
              >
                <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl">
                  <Image src={item.image} alt={item.title[loc]} fill sizes="120px" className="object-cover" />
                </div>
                <div>
                  <p className="text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-gold">
                    {item.title[loc]}
                  </p>
                  <p className="mt-1 text-xs text-foreground/50">{t("readTime", { minutes: item.readMinutes })}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      ) : null}
    </article>
  );
}
