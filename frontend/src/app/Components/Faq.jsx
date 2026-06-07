"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

const faqs = [
  {
    id: "01",
    question: "Can I upload a CV?",
    answer:
      "Nunc sed a nisl purus. Nibh dis faucibus proin lacus tristique. Sit congue non vitae odio sit erat in. Felis eu ultrices a sed massa. Commodo fringilla sed tempor risus laoreet ultricies ipsum.",
  },
  {
    id: "02",
    question: "How long will the recruitment process take?",
    answer:
      "The recruitment process usually depends on the company and role requirements.",
  },
  {
    id: "03",
    question: "What does the recruitment and selection process involve?",
    answer:
      "The process may include screening, interviews, assessments and final selection.",
  },
  {
    id: "04",
    question: "Do you recruit for Graduates, Apprentices and Students?",
    answer:
      "Yes, we provide opportunities for graduates, apprentices and students.",
  },
  {
    id: "05",
    question:
      "Can I receive notifications for any future jobs that may interest me?",
    answer:
      "Yes, you can subscribe to job alerts and notifications.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-6xl font-bold mb-5">
            Frequently Asked Questions
          </h2>

          <p className="text-gray-500 text-lg">
            At eu lobortis pretium tincidunt amet lacus ut aenean aliquet
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              className={`rounded-3xl transition-all duration-300 ${
                open === index
                  ? "bg-[#edf5f4] p-8"
                  : "border-b border-[#d8e7e4] py-8"
              }`}
            >
              <div
                onClick={() => setOpen(open === index ? -1 : index)}
                className="flex justify-between items-center cursor-pointer"
              >
                <div className="flex items-center gap-6">
                  <span className="text-4xl font-bold text-[#2ea59a]">
                    {faq.id}
                  </span>

                  <h3 className="text-3xl font-semibold">
                    {faq.question}
                  </h3>
                </div>

                <div className="w-12 h-12 rounded-full border-2 border-[#2ea59a] flex items-center justify-center">
                  {open === index ? (
                    <X className="text-[#2ea59a]" size={24} />
                  ) : (
                    <Plus className="text-[#2ea59a]" size={24} />
                  )}
                </div>
              </div>

              {open === index && (
                <p className="mt-5 ml-[72px] text-gray-600 leading-8 text-lg">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}