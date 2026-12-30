import type { Metadata } from "next";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import FeaturedSlider from "@/components/FeaturedSlider";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";

export const metadata: Metadata = {
  title: "عيادة باطنة وقلب في الباحة | د. هالة نجيب",
  description:
    "عيادة باطنة وقلب في الباحة بإشراف د. هالة نجيب: متابعة السكر والضغط، الجهاز الهضمي، أمراض الدم وتقييم القلب. احجزي موعدك عبر واتساب.",
  keywords: [
    "عيادة باطنة وقلب في الباحة",
    "دكتورة باطنة وقلب في الباحة",
    "دكتور باطنة وقلب في الباحة",
    "عيادة أمراض باطنة في الباحة",
    "عيادة باطنة وقلب في الباحة",
    "أمراض الجهاز الهضمي والكبد",
    "عيادة داخلية شاملة في الباحة",
    "أمراض الدم والمناعة",
  ],
  alternates: {
    canonical: "https://www.halaselim.com",
  },
  openGraph: {
    title: "عيادة باطنة وقلب في الباحة | د. هالة نجيب",
    description:
      "عيادة باطنة وقلب في الباحة بإشراف د. هالة نجيب: متابعة السكر والضغط، الجهاز الهضمي، أمراض الدم وتقييم القلب. احجزي موعدك عبر واتساب.",
    url: "https://www.halaselim.com",
    siteName: "عيادة د. هالة سليم",
    locale: "ar_EG",
    type: "website",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Hero />
      <AboutSection />
      <FeaturedSlider />
      <ServicesSection />
      <TestimonialsSection />
    </main>
  );
}
