import { notFound } from "next/navigation";
import { sanityClient } from "@/sanity/lib/client";
import { POST_BY_SLUG_QUERY } from "@/sanity/lib/queries";
import { PortableText } from "@portabletext/react";

export const revalidate = 60;

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await sanityClient.fetch(POST_BY_SLUG_QUERY, { slug });

  if (!post) notFound();

  const faqSchema =
    Array.isArray(post.faqs) && post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map(
            (item: { question: string; answer: string }) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }),
          ),
        }
      : null;

  return (
    <main dir="rtl" className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-extrabold text-slate-900">
        {post.title}
      </h1>

      {post.mainImageUrl && (
        <img
          src={post.mainImageUrl}
          alt={post.mainImageAlt || post.title}
          className="mb-8 w-full rounded-2xl object-cover"
        />
      )}
      {post.html ? (
        <div
          dir="rtl"
          className="space-y-4 text-base leading-8 text-slate-800 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_ul]:list-disc [&_ul]:pr-6 [&_li]:my-1"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      ) : Array.isArray(post.body) && post.body.length > 0 ? (
        <div dir="rtl" className="space-y-4 text-base leading-8 text-slate-800">
          <PortableText value={post.body} />
        </div>
      ) : post.excerpt ? (
        <p className="text-lg leading-8 text-slate-700">{post.excerpt}</p>
      ) : null}

      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </main>
  );
}
