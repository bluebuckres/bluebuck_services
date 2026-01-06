import React, { useState } from "react";
import { AIML_Service_FAQ_DATA } from "../constants";

const AIML_ServiceFAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative z-10 py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center mb-12">
          <span className="bg-surface-light dark:bg-background-dark text-text-light dark:text-text-dark text-sm font-bold px-8 py-2 rounded-sm shadow border border-subtle-grey-light dark:border-soft-navy uppercase">
            FAQ
          </span>
        </div>
        <div className="space-y-4">
          {AIML_Service_FAQ_DATA.map((faq, index) => (
            <div
              key={index}
              className="border-b border-subtle-grey-light dark:border-soft-navy pb-4"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex justify-between items-center w-full text-left group focus:outline-none"
              >
                <span className={`text-lg font-medium transition-colors ${activeIndex === index ? 'text-primary' : 'text-text-light dark:text-text-dark group-hover:text-primary'}`}>
                  {faq.question}
                </span>
                <span className={`material-icons text-slate-400 group-hover:text-primary transition-all duration-300 ${activeIndex === index ? 'rotate-45' : ''}`}>
                  add
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${activeIndex === index ? "max-h-40 opacity-100 mt-4" : "max-h-0 opacity-0"
                  }`}
              >
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pr-8">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIML_ServiceFAQ;
