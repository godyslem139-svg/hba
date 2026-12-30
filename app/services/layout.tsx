import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "خدمات أمراض الباطنة والقلب | د. هالة نجيب",
  description:
    "تعرّفي على خدمات أمراض الباطنة والقلب في عيادة د. هالة نجيب بالباحة: متابعة الأمراض المزمنة، الجهاز الهضمي، الكبد، الدم والمناعة وتقييم القلب.",
  alternates: {
    canonical: "https://www.halaselim.com/services",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}