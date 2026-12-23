"use client";
import { usePathname } from "next/navigation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

import {
  faqData,
  notificationsFaq,
  profileFaq,
  publicationFaq,
  settingsFaq,
} from "@/app/data/faqData";

type FaqItem = {
  id: number;
  question: string;
  answer: string;
};

interface LandingFaqProps {
  hideHeader?: boolean;
  fullWidth?: boolean;
}

const LandingFaq = ({ hideHeader, fullWidth = false }: LandingFaqProps) => {
  const pathname = usePathname();
  const faqMap: Record<string, FaqItem[]> = {
    "/support/publications": publicationFaq,
    "/support/account": profileFaq,
    "/support/settings": settingsFaq,
    "/support/notifications": notificationsFaq,
  };
  const faqToUse = faqMap[pathname] || faqData;
  // Landing page (not fullWidth) uses spacing measured from the Figma screenshots;
  // the support pages (fullWidth) keep their original styling.
  const landing = !fullWidth;
  return (
    <div
      className={
        landing
          ? "pt-21 pb-9 md:pt-34.75 md:pb-18.75 xl:pt-27 xl:pb-30.25 px-4.75 md:px-10 flex justify-center"
          : "mt-10 md:mt-10.5 mb-8.25 flex justify-center"
      }
    >
      <div className={`w-full ${landing ? "max-w-257.75" : ""}`}>
        {!hideHeader && (
          <header className="mb-6.75 md:mb-16.75 xl:mb-12.75 text-center">
            <h2 className="font-semibold text-[22px] leading-tight max-w-55 mx-auto mb-2 md:max-w-none md:text-2xl xl:font-bold xl:text-[32px]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm leading-[1.35] max-w-65 mx-auto md:max-w-none md:text-lg xl:text-[22px]">
              Find answers to common questions about AcademiaHub
            </p>
          </header>
        )}

        <div className={landing ? "mx-auto w-full md:max-w-183 xl:max-w-257.75" : ""}>
          <Accordion
            type="single"
            collapsible
            className={landing ? "w-full space-y-2.5 md:space-y-5.5 xl:space-y-4.75" : "w-full space-y-4"}
            defaultValue={landing ? undefined : "item-0"}
          >
            {faqToUse.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className={
                  landing
                    ? "rounded-lg border border-gray-200 bg-white shadow-xs px-4"
                    : "rounded-md border border-gray-400 px-4 py-2"
                }
              >
                <AccordionTrigger
                  className={
                    landing
                      ? "w-full flex items-center min-h-13.5 md:min-h-13.25 xl:min-h-11.75 py-2 justify-between text-left font-semibold text-gray-900 transition-colors duration-200 hover:text-gray-700 hover:no-underline"
                      : "w-full text-sm flex items-center h-8 justify-between py-2 md:py-5 text-left font-semibold text-gray-900 transition-colors duration-200 hover:text-gray-700"
                  }
                  style={landing ? undefined : { fontSize: "clamp(14px, 4vw, 24px)" }}
                >
                  <span
                    className={`block max-w-200 ${landing ? "text-sm" : "text-base sm:text-xl"}`}
                  >
                    {faq.question}
                  </span>
                </AccordionTrigger>

                <AccordionContent className="flex flex-col gap-4">
                  <div
                    className="mt-2 leading-relaxed text-[#2d2d2d]"
                    style={landing ? { fontSize: "15px" } : { fontSize: "clamp(16px, 4vw, 18px)" }}
                  >
                    {faq.answer}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default LandingFaq;
