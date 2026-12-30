"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (pathname?.startsWith("/studio")) {
    return null;
  }

  return (
    <header
      className="relative md:sticky top-0 z-50 w-full font-sans shadow-[0_15px_40px_rgba(0,130,169,0.3)]"
      dir="rtl"
    >
      <div className="bg-[#0082a9] px-4 md:px-6 py-4 md:py-6 flex items-center justify-between gap-4 relative overflow-hidden border-b border-white/10">
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />

        <Link
          href="/"
          title="الصفحة الرئيسية - عيادة الدكتورة هالة نجيب محمد سليم"
          className="flex items-center gap-3 md:gap-4 group"
        >
          <div className="relative w-14 h-14 md:w-18 md:h-18 rounded-2xl overflow-hidden border-2 border-white/40 shadow-xl bg-white flex-shrink-0 group-hover:scale-105 transition-transform">
            <Image
              src="/logo.webp"
              alt="شعار عيادة الدكتورة هالة نجيب محمد سليم"
              title="شعار عيادة الدكتورة هالة نجيب"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col text-white text-right">
            <span className="text-base md:text-xl font-extrabold tracking-wide">
              د. هالة نجيب محمد سليم
            </span>
            <span className="text-[11px] md:text-xs font-light text-white/90">
              نايب اول أمراض الباطنة والقلب والأوعية الدموية
            </span>
          </div>
        </Link>

        {/* القائمة الرئيسية للشاشات الكبيرة (سطح المكتب) */}
        <nav className="hidden lg:flex items-center gap-6 text-white text-sm lg:text-base font-bold tracking-wide">
          <Link
            href="/"
            title="الذهاب إلى الصفحة الرئيسية"
            className="hover:text-[#5bc0de] transition-colors relative py-1 after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-[#5bc0de] hover:after:w-full after:transition-all"
          >
            الرئيسية
          </Link>
          <Link
            href="/services"
            title="استعرض خدماتنا الطبية والعلاجية"
            className="hover:text-[#5bc0de] transition-colors relative py-1 after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-[#5bc0de] hover:after:w-full after:transition-all"
          >
            خدماتنا الطبية
          </Link>
          <Link
            href="/about"
            title="تعرف أكثر على مسيرة الدكتورة هالة نجيب"
            className="hover:text-[#5bc0de] transition-colors relative py-1 after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-[#5bc0de] hover:after:w-full after:transition-all"
          >
            من نحن
          </Link>
          <Link
            href="/privacy-policy"
            title="سياسة الخصوصية وحماية البيانات"
            className="hover:text-[#5bc0de] transition-colors relative py-1 after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-[#5bc0de] hover:after:w-full after:transition-all"
          >
            سياسة الخصوصية
          </Link>
          <Link
            href="/contact"
            title="تواصل معنا واعرف طرق الاتصال"
            className="hover:text-[#5bc0de] transition-colors relative py-1 after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-[#5bc0de] hover:after:w-full after:transition-all"
          >
            اتصل بنا
          </Link>

          <Link
            href="/articles"
            title="المقالات الطبية والنصائح العلاجية"
            className="hover:text-[#5bc0de] transition-colors"
          >
            المقالات
          </Link>

          <Link
            href="/faq"
            title="الأسئلة الشائعة حول العيادة والخدمات"
            className="hover:text-[#5bc0de] transition-colors"
          >
            الأسئلة الشائعة
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/966537028009"
            target="_blank"
            rel="noopener noreferrer"
            title="احجز موعد استشارة طبية فورية عبر واتساب"
            className="hidden sm:inline-flex px-6 md:px-7 py-2.5 md:py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs md:text-sm shadow-2xl hover:scale-105 transition-all border border-white/25 whitespace-nowrap items-center gap-2"
          >
            <span>احجز استشارتك</span>
            <svg className="w-4 h-4 fill-current" viewBox="0 0 448 512">
              <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18.1-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18.1-17.5 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
            </svg>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            title="فتح أو إغلاق القائمة الرئيسية"
            aria-label="القائمة الرئيسية"
            className="lg:hidden p-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none border border-white/20"
          >
            <svg className="w-6 h-6 fill-current" viewBox="0 0 448 512">
              {mobileMenuOpen ? (
                <path d="M432 256c0 17.7-14.3 32-32 32L48 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l352 0c17.7 0 32 14.3 32 32z" />
              ) : (
                <path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM432 416L32 416c-17.7 0-32-14.3-32-32s14.3-32 32-32l400 0c17.7 0 32 14.3 32 32s-14.3 32-32 32z" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div className="hidden lg:flex bg-[#5bc0de] px-6 py-3.5 items-center justify-between gap-4 relative overflow-hidden border-b-4 border-[#0082a9]">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/25 rounded-full blur-2xl pointer-events-none" />

        <a
          href="tel:+966537028009"
          title="الاتصال المباشر بعيادة الدكتورة هالة نجيب عبر الهاتف"
          className="flex items-center gap-3 text-slate-950 hover:text-white transition-colors font-bold text-sm bg-white/30 px-5 py-2 rounded-xl backdrop-blur-sm shadow-sm"
        >
          <span className="text-slate-900">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 512 512">
              <path d="M164.9 24.6c-7.7-18.6-28.5-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-18.9-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 333.6 178.4 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z" />
            </svg>
          </span>
          <span>+966 53 702 8009</span>
        </a>

        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/966537028009"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-slate-950/20 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-semibold transition-all shadow-sm border border-white/20 group"
            title="تواصل معنا فوراً عبر تطبيق واتساب"
          >
            <svg
              className="w-4 h-4 fill-current group-hover:scale-110 transition-transform"
              viewBox="0 0 448 512"
            >
              <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18.1-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18.1-17.5 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
            </svg>
            <span>واتساب</span>
          </a>

          <a
            href="https://www.instagram.com/hala.selim76/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-slate-950/20 hover:bg-pink-600 text-white px-4 py-2 rounded-xl text-xs font-semibold transition-all shadow-sm border border-white/20 group"
            title="تابع صفحة العيادة الرسمية على إنستجرام"
          >
            <svg
              className="w-4 h-4 fill-current group-hover:scale-110 transition-transform"
              viewBox="0 0 448 512"
            >
              <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
            </svg>
            <span>إنستجرام</span>
          </a>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0082a9] border-t border-white/15 px-6 py-6 space-y-5 text-white shadow-2xl transition-all animate-fadeIn">
          <nav className="flex flex-col space-y-3.5 text-base font-bold">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              title="الذهاب إلى الصفحة الرئيسية"
              className="hover:text-[#5bc0de] transition-colors py-1.5 border-b border-white/10"
            >
              الرئيسية
            </Link>
            <Link
              href="/services"
              onClick={() => setMobileMenuOpen(false)}
              title="استعرض خدماتنا الطبية"
              className="hover:text-[#5bc0de] transition-colors py-1.5 border-b border-white/10"
            >
              خدماتنا الطبية
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              title="تعرف أكثر على مسيرة الدكتورة هالة نجيب"
              className="hover:text-[#5bc0de] transition-colors py-1.5 border-b border-white/10"
            >
              من نحن
            </Link>
            <Link
              href="/privacy-policy"
              onClick={() => setMobileMenuOpen(false)}
              title="سياسة الخصوصية وحماية البيانات"
              className="hover:text-[#5bc0de] transition-colors py-1.5 border-b border-white/10"
            >
              سياسة الخصوصية
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              title="تواصل معنا"
              className="hover:text-[#5bc0de] transition-colors py-1.5 border-b border-white/10"
            >
              اتصل بنا
            </Link>

            <Link
              href="/articles"
              onClick={() => setMobileMenuOpen(false)}
              title="المقالات الطبية والنصائح العلاجية"
              className="hover:text-[#5bc0de] transition-colors py-1.5 border-b border-white/10"
            >
              المقالات
            </Link>

            <Link
              href="/faq"
              onClick={() => setMobileMenuOpen(false)}
              title="الأسئلة الشائعة"
              className="hover:text-[#5bc0de] transition-colors py-1.5 border-b border-white/10"
            >
              الأسئلة الشائعة
            </Link>
          </nav>

          <div className="pt-2">
            <a
              href="https://wa.me/966537028009"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              title="احجز موعد استشارتك الطبية الآن عبر واتساب"
              className="block text-center py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-xl border border-white/20"
            >
              احجز استشارتك الآن عبر واتساب
            </a>
          </div>

          <div className="pt-4 border-t border-white/15 space-y-3">
            <a
              href="tel:+966537028009"
              title="اتصل بنا مباشرة عبر الهاتف"
              className="flex items-center justify-center gap-3 text-slate-950 font-bold text-sm bg-white px-4 py-2.5 rounded-xl shadow-sm"
            >
              <span>📞</span>
              <span>+966 53 702 8009</span>
            </a>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href="https://wa.me/966537028009"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1 bg-emerald-600 text-white py-2 rounded-xl text-xs font-semibold shadow-sm"
                title="تواصل عبر واتساب"
              >
                واتساب
              </a>
              <a
                href="https://www.instagram.com/hala.selim76/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1 bg-pink-600 text-white py-2 rounded-xl text-xs font-semibold shadow-sm"
                title="تابعنا على إنستجرام"
              >
                إنستجرام
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="absolute -bottom-2 left-0 right-0 h-4 bg-[#5bc0de] blur-md opacity-85 pointer-events-none" />
    </header>
  );
}
