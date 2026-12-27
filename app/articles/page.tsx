import ArticlesSlider, { ArticleCardItem } from "@/components/ArticlesSlider";
import { sanityClient } from "@/sanity/lib/client";
import { POSTS_QUERY } from "@/sanity/lib/queries";

export const revalidate = 60;

export const metadata = {
  title: "المقالات | د. هالة نجيب محمد سليم",
  description:
    "مقالات وتوعية طبية متخصصة في أمراض الباطنة والقلب والأوعية الدموية.",
};

export default async function ArticlesPage() {
  const articles = await sanityClient.fetch<ArticleCardItem[]>(POSTS_QUERY);

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            المقالات الطبية
          </h1>
          <p className="mt-3 text-slate-600">
            تصفح أحدث المقالات والنصائح الطبية في سلايدات منظمة.
          </p>
        </div>

        <ArticlesSlider articles={articles ?? []} />
      </div>
    </main>
  );
}
