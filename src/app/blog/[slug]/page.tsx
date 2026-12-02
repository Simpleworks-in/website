import Link from "next/link";
import Image from "next/image";
import Markdoc from "@markdoc/markdoc";
import React from "react";
import { notFound } from "next/navigation";
import { createReader } from "@keystatic/core/reader";
import { CATEGORY_HUBS, POST_HUBS } from "@/lib/blog-hubs";
import keystaticConfig from "../../../../keystatic.config";
import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/share-image";
const reader = () => createReader(process.cwd(), keystaticConfig);

const hubOf = (slug: string, category?: string | null) =>
  POST_HUBS[slug] ?? (category ? CATEGORY_HUBS[category] : undefined);

async function getRelatedPosts(slug: string, category?: string | null) {
  const all = await reader().collections.posts.all();
  const hub = hubOf(slug, category);
  const others = all
    .filter((p) => p.slug !== slug)
    .sort((a, b) => String(b.entry.date ?? "").localeCompare(String(a.entry.date ?? "")));
  const sameHub = hub ? others.filter((p) => hubOf(p.slug, p.entry.category) === hub) : [];
  const sameCategory = others.filter(
    (p) => p.entry.category === category && !sameHub.includes(p),
  );
  return [...sameHub, ...sameCategory].slice(0, 3);
}

const formatDate = (iso: string | null) => {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  } catch {
    return iso ?? "";
  }
};

/** Rough reading-time estimate: ~200 words per minute. */
function readingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export async function generateStaticParams() {
  const posts = await reader().collections.posts.list();
  return posts.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await reader().collections.posts.read(slug);
  if (!post) return { title: "Post not found" };

  const title = post.seoTitle?.trim() || post.title;
  const description = post.seoDescription?.trim() || post.excerpt;
  const url = `https://www.simpleworks.in/blog/${slug}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      images: [SHARE_IMAGE],
      title,
      description,
      url,
      type: "article",
      publishedTime: post.date ?? undefined,
      authors: ["Premraj Menon"],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await reader().collections.posts.read(slug);
  if (!post) notFound();

  const { node } = await post.content();
  const renderable = Markdoc.transform(node);

  // Plain-text version for reading-time estimate
  const plainText = Markdoc.renderers.html(renderable).replace(/<[^>]+>/g, " ");
  const mins = readingTime(plainText);
  const related = await getRelatedPosts(slug, post.category);

  const url = `https://www.simpleworks.in/blog/${slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    author: {
      "@id": "https://www.simpleworks.in/#prem",
      name: "Premraj Menon",
    },
    publisher: {
      "@id": "https://www.simpleworks.in/#organization",
      name: "Simpleworks Consulting",
    },
    datePublished: post.date ?? undefined,
    dateModified: post.date ?? undefined,
    url,
    description: post.seoDescription?.trim() || post.excerpt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };

  return (
    <article className="mx-auto max-w-prose-col px-6 py-16 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Back link */}
      <Link
        href="/blog"
        className="mb-10 inline-flex items-center gap-2 text-[12px] uppercase tracking-wide-4 text-light transition-colors hover:text-red"
      >
        ← Back to all posts
      </Link>

      {/* Post header */}
      <header className="mb-12">
        <span className="inline-block bg-red px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide-4 text-white">
          {post.category}
        </span>
        <h1 className="mt-5 text-[38px] font-bold leading-[1.12] tracking-tight-2 md:text-[48px]">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="mt-4 text-[17px] italic leading-[1.65] text-mid">
            {post.excerpt}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-3 text-[13px] text-light">
          <span>Premraj Menon</span>
          <span className="text-rule">·</span>
          <span>{formatDate(post.date)}</span>
          <span className="text-rule">·</span>
          <span>{mins} min read</span>
        </div>
        <div className="mt-6 h-[2px] w-10 bg-red" />
      </header>

      {/* Body — prose-post class defined in globals.css */}
      <div className="prose-post mt-2">
        {Markdoc.renderers.react(renderable, React)}
      </div>

      {/* Author card */}
      <div className="mt-16 flex items-start gap-5 border-t border-rule pt-10">
        <div className="relative h-[72px] w-[72px] flex-shrink-0 overflow-hidden rounded-full">
          <Image
            src="/prem-menon.png"
            alt="Premraj Menon"
            fill
            sizes="72px"
            className="object-cover mix-blend-multiply"
          />
        </div>
        <div>
          <p className="text-[15px] font-bold">Premraj Menon</p>
          <p className="mt-1 text-[13px] leading-[1.65] text-mid">
            Founder, Simpleworks Consulting. 39 years across Telecom, Automotive
            and Consumer Durables — now helping Indian MSME and family-business
            founders grow with clarity. He has co-founded a small business,
            been on the management team of another, and worked with around
            3,000 MSME partners over 30 years.
          </p>
          <div className="mt-3 flex gap-4 text-[12px] uppercase tracking-wide-4">
            <Link href="/about" className="text-red hover:text-ink transition-colors">
              About Premraj →
            </Link>
            <Link href="/contact" className="text-red hover:text-ink transition-colors">
              Work together →
            </Link>
          </div>
        </div>
      </div>

      {/* Related posts: same hub, so every post links on to its neighbours */}
      {related.length > 0 && (
        <section className="mt-14 border-t border-rule pt-10" aria-labelledby="related-heading">
          <h2
            id="related-heading"
            className="mb-6 text-[11px] font-light uppercase tracking-widest text-light md:text-[13px]"
          >
            Related posts
          </h2>
          <ul className="flex flex-col">
            {related.map((r) => (
              <li key={r.slug} className="border-b border-rule py-4 first:pt-0">
                <Link
                  href={`/blog/${r.slug}`}
                  className="text-[17px] font-bold leading-snug text-ink transition-colors hover:text-red"
                >
                  {r.entry.title}
                </Link>
                {r.entry.excerpt ? (
                  <p className="mt-1 line-clamp-2 text-[14px] leading-[1.6] text-mid">
                    {r.entry.excerpt}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Footer nav */}
      <div className="mt-14 border-t border-rule pt-8">
        <Link
          href="/blog"
          className="text-[14px] tracking-wide-3 text-red transition-colors hover:text-ink"
        >
          ← More posts
        </Link>
      </div>
    </article>
  );
}
