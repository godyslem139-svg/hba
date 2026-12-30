import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton"; // استيراد زر الواتساب

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// إعدادات الـ Metadata والـ Open Graph الخاصة بالدكتورة هالة
export const metadata: Metadata = {
  title: "عيادة باطنة وقلب في الباحة | د. هالة نجيب",
  description:
    "تعرّفي على دكتورة باطنية في الباحة د. هالة نجيب محمد سليم، استشاري أمراض الباطنة والقلب والأوعية الدموية بخبرة تتجاوز 26 عامًا. احجزي الآن.",
  openGraph: {
    title: "عيادة باطنة وقلب في الباحة | د. هالة نجيب",
    description:
      "عيادة باطنة وقلب في الباحة بإشراف د. هالة نجيب: متابعة السكر والضغط، الجهاز الهضمي، أمراض الدم وتقييم القلب. احجزي موعدك عبر واتساب.",
    url: "https://www.halaselim.com/",
    siteName: "عيادة د. هالة نجيب",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "لوجو عيادة د. هالة نجيب",
      },
    ],
    locale: "ar_EG",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />

        {/* زر الواتساب العايم */}
        <WhatsAppButton />
      </body>
    </html>
  );
}
