import { notFound } from "next/navigation";
import { sanityClient } from "@/sanity/lib/client";
import { POST_BY_SLUG_QUERY } from "@/sanity/lib/queries";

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

      {post.htmlContent ? (
        <div
          className="prose prose-slate max-w-none"
          dangerouslySetInnerHTML={{ __html: post.htmlContent }}
        />
      ) : (
        <p className="text-slate-600">{post.excerpt}</p>
      )}

      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </main>
  );
}
