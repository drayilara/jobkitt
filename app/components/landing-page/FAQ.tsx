"use client"

import { useState } from "react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Is there a free trial?",
      answer:
        "Yes, everyone gets a 7-day free trial to try out all the features.",
    },
    {
      question: "Are there AI features?",
      answer:
        "Yes, Jobkitt is built from the ground up with AI, you will get custom suggestions with AI. Even more exciting AI features coming soon",
    },
    {
      question: "Can I match my resume to a specific Job description?",
      answer:
        "Yes, Paste the job description into jobkitt, and our AI will tailor its suggestions to that job description.",
    },
    {
      question: "Can I edit my resume after downloading it?",
      answer:
        "Yes, you can continue editing your resume online after downloading it.",
    },
    {
      question: "Are the resume templates ATS-friendly?",
      answer:
        "Yes, all our resume templates are optimized to be ATS-friendly and ensure compatibility with applicant tracking systems.",
    },
    {
      question: "Can I upload my existing resume for editing?",
      answer:
        "Yes, you can upload your existing resume and customize it with our editor.",
    },
    {
      question: "What formats can I download my resume in?",
      answer: "You can download your resume in PDF",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div id="FAQ" className="lg:p-[120px] px-[20px] py-[60px] md:py-[120px] bg-jkitt-neutral-50">
      <h2 className="text-[40px] md:text-[64px] font-[600] text-jkitt-dark-500 text-center mb-[40px]">
        Frequently asked questions
      </h2>
      <div className="space-y-[40px]">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`border rounded-lg overflow-hidden transition-all ${
              openIndex === index ? "border-purple-500" : "border-gray-200"
            }`}
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center py-4 px-6 text-left focus:outline-none"
            >
              <span className="text-[20px] md:text-[32px] font-[600] text-[#242424]">
                {faq.question}
              </span>
              <span>
                {openIndex === index ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="23"
                    height="13"
                    viewBox="0 0 23 13"
                    fill="none"
                  >
                    <path
                      d="M2 11.5L11.5 2L21 11.5"
                      stroke="url(#paint0_linear_2902_11662)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear_2902_11662"
                        x1="11.5"
                        y1="2"
                        x2="11.5"
                        y2="11.5"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#6B41F6" />
                        <stop offset="1" stopColor="#8967F8" />
                      </linearGradient>
                    </defs>
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="23"
                    height="13"
                    viewBox="0 0 23 13"
                    fill="none"
                  >
                    <path
                      d="M2 2L11.5 11.5L21 2"
                      stroke="#413A57"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
            </button>
            {openIndex === index && (
              <div className="px-6 pb-4 text-[#323232] text-[18px] font-[400]">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
