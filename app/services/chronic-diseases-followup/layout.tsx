import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "متابعة السكر والضغط والكوليسترول | د. هالة نجيب",
  description:
    "برنامج متابعة السكر والضغط والكوليسترول مع د. هالة نجيب في الباحة: قراءة الفحوصات، ضبط الأدوية ونمط الحياة. احجز استشارتك.",
  alternates: {
    canonical: "https://www.halaselim.com/services/chronic-diseases-followup",
  },
  openGraph: {
    title: "متابعة السكر والضغط والكوليسترول | د. هالة نجيب",
    description:
      "برنامج متابعة السكر والضغط والكوليسترول مع د. هالة نجيب في الباحة: قراءة الفحوصات، ضبط الأدوية ونمط الحياة. احجز استشارتك.",
    url: "https://www.halaselim.com/services/chronic-diseases-followup",
    siteName: "عيادة د. هالة نجيب",
    locale: "ar_SA",
    type: "website",
  },
};

export default function ChronicDiseasesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
