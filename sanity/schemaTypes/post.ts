import { defineArrayMember, defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  title: "المقالات والمدونة",
  type: "document",
  groups: [
    {
      name: "content",
      title: "1. المحتوى والوسائط",
      default: true,
    },
    {
      name: "seo",
      title: "2. إعدادات السيو والكلمات المفتاحية",
    },
    {
      name: "taxonomy",
      title: "3. التصنيف والخدمة المرتبطة",
    },
  ],
  fields: [
    // --- التبويب 1: المحتوى والوسائط ---
    defineField({
      name: "title",
      title: "عنوان المقال",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "الرابط (Slug)",
      type: "slug",
      group: "content",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "mainImage",
      title: "الصورة الرئيسية",
      type: "image",
      group: "content",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "النص البديل (Alt Text)",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "publishedAt",
      title: "تاريخ النشر",
      type: "datetime",
      group: "content",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "body",
      title: "محتوى المقال (المحرر العادي)",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({ type: "block" }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "النص البديل (Alt Text)",
              type: "string",
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "htmlContent",
      title: "محتوى HTML مباشر (اختياري بدلاً من المحرر العادي)",
      description:
        "اكتب الكود هنا واستخدم روابط الصور المنسوخة إذا كنت تريد كتابة المقال بلغة HTML مباشرةً من المكتبة بالأعلى.",
      type: "text",
      rows: 15,
      group: "content",
    }),

    // --- التبويب 2: إعدادات السيو والكلمات المفتاحية ---
    defineField({
      name: "metaTitle",
      title: "عنوان السيو (Meta Title)",
      type: "string",
      group: "seo",
      description: "اختياري: لو سيبته فاضي هيتاخد عنوان المقال تلقائياً",
    }),
    defineField({
      name: "metaDescription",
      title: "الوصف التعريفي (Meta Description)",
      type: "text",
      rows: 3,
      group: "seo",
      validation: (rule) => rule.max(160).warning("يفضّل ألا يتجاوز 160 حرف"),
    }),
    defineField({
      name: "keywords",
      title: "الكلمات المفتاحية (Keywords)",
      type: "array",
      group: "seo",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "faqs",
      title: "الأسئلة الشائعة (FAQ Schema)",
      description:
        "أضف الأسئلة والأجوبة الخاصة بالمقال لتظهر في الصفحة وكـ JSON-LD",
      type: "array",
      group: "seo",
      of: [
        defineArrayMember({
          type: "object",
          name: "faqItem",
          title: "سؤال وجواب",
          fields: [
            defineField({
              name: "question",
              title: "السؤال",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "answer",
              title: "الإجابة",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "question",
              subtitle: "answer",
            },
          },
        }),
      ],
    }),

    // --- التبويب 3: التصنيف والخدمة المرتبطة ---
    defineField({
      name: "category",
      title: "التصنيف",
      type: "string",
      group: "taxonomy",
      description: "مثال: أمراض الباطنة، جراحة الأوعية الدموية، نصائح طبية",
    }),
    defineField({
      name: "relatedService",
      title: "الخدمة المرتبطة",
      type: "string",
      group: "taxonomy",
      description: "اسم أو رابط الخدمة المرتبطة بالمقال داخل الموقع",
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "mainImage",
    },
  },
});
