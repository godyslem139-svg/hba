import type { Metadata } from "next";
import Link from "next/link";
import FaqAccordion, { type FaqItem } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "الأسئلة الشائعة | عيادة د. هالة نجيب محمد سليم في الباحة",
  description:
    "إجابات واضحة عن الحجز، الخدمات الباطنية والقلبية، الاستشارات عن بعد، التحضير للتحاليل، ومواعيد العمل في الباحة.",
  alternates: {
    canonical: "https://halaselim.com/faq",
  },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "س1: كيف أحجز موعدًا في عيادة د. هالة نجيب؟",
    answer:
      "يمكنك الحجز عبر نموذج الحجز في الموقع، أو بمراسلتنا على واتساب، أو بالاتصال هاتفيًا خلال ساعات العمل من السبت إلى الخميس بين العاشرة صباحًا والعاشرة مساءً. سنؤكد لك الموعد المناسب ونخبرك بالتحضيرات والمستندات المطلوبة قبل الزيارة.",
  },
  {
    question: "س2: ما الخدمات التي تقدمها العيادة؟",
    answer:
      "تشمل الخدمات تقييم الحالات الباطنية، متابعة الأمراض المزمنة مثل السكري والضغط والكوليسترول، تشخيص أمراض المعدة والقولون والارتجاع، أمراض الكبد والمرارة، تقييم حالات القلب والصدر والأوعية الدموية، وأمراض الدم والمناعة، مع إحالة دقيقة للتخصص المناسب عند الحاجة.",
  },
  {
    question: "س3: هل تقدم العيادة استشارة طبية عن بعد؟",
    answer:
      "نعم، يمكن ترتيب استشارة طبية عن بعد عبر واتساب أو مكالمة مرئية حسب الحالة، وهي مناسبة لمتابعة النتائج ومراجعة الفحوصات والأعراض المستقرة. أما الحالات الطارئة مثل ألم الصدر الشديد أو ضيق النفس المفاجئ فتحتاج مراجعة قسم الطوارئ فورًا.",
  },
  {
    question: "س4: أين تقع العيادة وما ساعات العمل؟",
    answer:
      "العنوان المعلن حاليًا هو حي بالعلاء الباحة، المملكة العربية السعودية، وساعات العمل من السبت إلى الخميس من العاشرة صباحًا حتى العاشرة مساءً. يُفضّل تأكيد الموقع الدقيق عبر واتساب قبل الحضور لتفادي أي التباس في العنوان.",
  },
  {
    question: "س5: ما الذي يجب إحضاره أو التحضير له قبل زيارة الباطنة والقلب؟",
    answer:
      "يُفضّل إحضار أحدث التحاليل المخبرية، تقارير الأشعة أو تخطيط القلب السابقة، وقائمة كاملة بالأدوية والجرعات الحالية. إذا كان الفحص يشمل سكر صائم أو دهون، يُنصح بالصيام من 8 إلى 12 ساعة بعد التأكد من فريق العيادة.",
  },
  {
    question: "س6: متى أحتاج إلى مراجعة طبيب الباطنة والقلب بشكل عاجل؟",
    answer:
      "تستدعي الأعراض المستمرة مثل ارتفاع الضغط غير المنضبط، خفقان القلب المتكرر، الدوخة، تورم القدمين، أو ألم المعدة المتصاعد حجز موعد قريب. أما الألم الضاغط في الصدر أو ضيق التنفس الحاد أو الإغماء فهذه طوارئ طبية ولا تنتظر الموعد.",
  },
  {
    question: "س7: هل يمكن متابعة خطة علاج السكري والضغط والكوليسترول دوريًا؟",
    answer:
      "نعم، المتابعة الدورية جزء أساسي من رعاية الأمراض المزمنة؛ حيث نراجع قراءات المنزل والنتائج المخبرية لتعديل الجرعات والنظام الغذائي والوقاية من المضاعفات القلبية والكلوية والعصبية.",
  },
  {
    question: "س8: ما تخصص د. هالة نجيب محمد سليم؟",
    answer:
      "تخصصها أمراض الباطنة والقلب والأوعية الدموية، وتعمل استشارية ونايب أول في هذا المجال. تقدم تقييمًا شاملًا للأعراض الباطنية، ومتابعة السكري والضغط والكوليسترول، وتقييم القلب والصدر، وأمراض الجهاز الهضمي والكبد، وأمراض الدم والمناعة.",
  },
  {
    question: "س9: كم سنة خبرة لدى الدكتورة؟",
    answer:
      "تشير صفحة السيرة الذاتية إلى أكثر من 26 عامًا من الخبرة المهنية والأكاديمية، منها نحو 14 عامًا في المملكة العربية السعودية، بين العمل في أقسام الباطنة والعناية المركزة والمستشفيات، والتدريس والاستشارات الطبية.",
  },
  {
    question: "س10: هل يمكن حجز استشارة حضورية أو عن بعد؟",
    answer:
      "نعم، الحجز متاح عبر نموذج الموقع أو واتساب، ويمكن ترتيب استشارة عن بعد لمراجعة الفحوصات والنتائج أو متابعة الحالات المستقرة. أما الأعراض الجديدة أو الحالات الطارئة فتحتاج تقييمًا حضوريًا أو مراجعة قسم الطوارئ.",
  },
];

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="bg-gradient-to-l from-[#006b8f] to-[#0082a9] text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-sm font-medium mb-4">
            دليل المرضى والمراجعين
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4">
            الأسئلة الشائعة
          </h1>
          <p className="text-white/90 text-base md:text-lg max-w-2xl mx-auto">
            إجابات مباشرة عن الحجز، الخدمات الباطنية والقلبية، والمتابعة في
            عيادة د. هالة نجيب محمد سليم بالباحة .
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-12">
        <FaqAccordion items={FAQ_ITEMS} />

        <div className="mt-10 rounded-2xl bg-white border border-slate-200 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              لم تجد إجابة لسؤالك؟
            </h2>
            <p className="text-slate-600 text-sm md:text-base mt-1">
              تواصل مع فريق العيادة لحجز استشارة أو تأكيد تفاصيل الزيارة.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/booking"
              className="px-5 py-3 rounded-xl bg-[#0082a9] hover:bg-[#006b8f] text-white font-semibold transition-colors"
            >
              احجز استشارتك
            </Link>
            <Link
              href="/contact"
              className="px-5 py-3 rounded-xl border border-[#0082a9] text-[#0082a9] hover:bg-[#0082a9]/5 font-semibold transition-colors"
            >
              اتصل بنا
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
