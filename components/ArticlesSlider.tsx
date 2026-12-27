"use client";

import { useState } from "react";
import Link from "next/link";

export interface ArticleCardItem {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt?: string;
  mainImageUrl?: string;
  mainImageAlt?: string;
  categoryTitle?: string;
}

export default function ArticlesSlider({
  articles,
}: {
  articles: ArticleCardItem[];
}) {
  const perSlide = 3;
  const slides: ArticleCardItem[][] = [];
  for (let i = 0; i < articles.length; i += perSlide) {
    slides.push(articles.slice(i, i + perSlide));
  }

  const [current, setCurrent] = useState(0);

  if (!slides.length) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-600">
        لا توجد مقالات منشورة حتى الآن. يمكنك إضافة مقال من لوحة التحكم
        `/studio/structure/post`.
      </div>
    );
  }

  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const nextSlide = () =>
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  return (
    <div dir="rtl" className="relative">
      {/* شريط التحكم العلوي */}
      <div className="mb-6 flex items-center justify-between">
        <span className="text-sm text-slate-500">
          سلايد {current + 1} من {slides.length}
        </span>

        {slides.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="السلايد السابق"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 transition hover:border-[#0b8793] hover:text-[#0b8793]"
            >
              →
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="السلايد التالي"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0b8793] text-white transition hover:bg-[#096d77]"
            >
              ←
            </button>
          </div>
        )}
      </div>

      {/* نافذة السلايدات */}
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(${current * 100}%)` }}
        >
          {slides.map((group, idx) => (
            <div
              key={idx}
              className="grid w-full shrink-0 grid-cols-1 gap-6 md:grid-cols-3"
            >
              {group.map((article) => (
                <article
                  key={article._id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <Link
                    href={`/articles/${article.slug}`}
                    className="block aspect-[16/10] overflow-hidden bg-slate-100"
                  >
                    {article.mainImageUrl ? (
                      <img
                        src={article.mainImageUrl}
                        alt={article.mainImageAlt || article.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-sm text-slate-400">
                        د. هالة نجيب سليم
                      </div>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col p-5">
                    {article.categoryTitle && (
                      <span className="mb-2 w-fit rounded-full bg-[#0b8793]/10 px-3 py-1 text-xs font-medium text-[#0b8793]">
                        {article.categoryTitle}
                      </span>
                    )}

                    <h2 className="mb-2 text-lg font-bold text-slate-900 line-clamp-2">
                      <Link
                        href={`/articles/${article.slug}`}
                        className="hover:text-[#0b8793]"
                      >
                        {article.title}
                      </Link>
                    </h2>

                    {article.excerpt && (
                      <p className="mb-4 text-sm leading-relaxed text-slate-600 line-clamp-3">
                        {article.excerpt}
                      </p>
                    )}

                    <div className="mt-auto pt-2">
                      <Link
                        href={`/articles/${article.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[#0b8793] hover:underline"
                      >
                        اقرأ المقال ←
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* نقاط التنقل */}
      {slides.length > 1 && (
        <div className="mt-6 flex items-center justify-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`الذهاب إلى السلايد ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                current === idx ? "w-7 bg-[#0b8793]" : "w-2.5 bg-slate-300"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
