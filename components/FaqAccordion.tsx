"use client";

import { useState } from "react";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={item.question}
            className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
              isOpen
                ? "border-[#0082a9] bg-white shadow-md"
                : "border-slate-200 bg-white hover:border-[#0082a9]/60"
            }`}
          >
            <button
              type="button"
              onClick={() => toggleItem(index)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-right cursor-pointer select-none"
            >
              <span className="text-base md:text-lg font-bold text-slate-900 leading-snug">
                {item.question}
              </span>

              <span
                className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                  isOpen
                    ? "bg-[#0082a9] text-white"
                    : "bg-[#0082a9]/10 text-[#0082a9]"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className={`w-6 h-6 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                  aria-hidden="true"
                >
                  <path
                    d="M6 9.5L12 15.5L18 9.5"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>

            {isOpen && (
              <div className="px-6 pb-6 pt-1 border-t border-slate-100">
                <p className="text-slate-700 leading-relaxed text-sm md:text-base">
                  {item.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
