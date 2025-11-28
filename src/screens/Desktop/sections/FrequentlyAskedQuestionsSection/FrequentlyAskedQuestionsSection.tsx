import { PlusIcon } from "lucide-react";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";
import { Badge } from "../../../../components/ui/badge";

const leftColumnFaqs = [
  {
    id: "item-1",
    question: "What exactly is included in your Hong Kong PSP\nsetup service?",
  },
  {
    id: "item-2",
    question:
      "How much does the Hong Kong PSP setup cost and what payment methods do you accept?",
  },
  {
    id: "item-3",
    question: "How long does the complete Hong Kong PSP setup take?",
  },
  {
    id: "item-4",
    question: "Why Hong Kong for PSP setup instead of other jurisdictions?",
  },
  {
    id: "item-5",
    question: "What ongoing support do you provide after setup?",
  },
  {
    id: "item-6",
    question: "How do I get started with the Hong Kong\nPSP setup?",
  },
];

const rightColumnFaqs = [
  {
    id: "item-7",
    question:
      "Can you help if I've been banned by Stripe, PayPal, or other processors?",
  },
  {
    id: "item-8",
    question: "What processing volumes can the Hong Kong\nPSP handle?",
  },
  {
    id: "item-9",
    question: "What types of businesses can use Hong Kong PSP accounts?",
  },
  {
    id: "item-10",
    question: "Is the Hong Kong PSP setup completely legal and compliant?",
  },
  {
    id: "item-11",
    question: "Do you offer any guarantees on the Hong Kong PSP setup?",
  },
  {
    id: "item-12",
    question:
      "What documents do I need to provide for the Hong Kong\nPSP setup?",
  },
];

export const FrequentlyAskedQuestionsSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full gap-14 px-[120px] py-20">
      <header className="gap-4 flex flex-col items-center w-full">
        <Badge
          variant="outline"
          className="inline-flex items-center px-[15px] py-[5px] bg-[#ffffff01] rounded-[32px] border-[#4c2f8c] shadow-[inset_0px_-7px_11px_#a48fff1f] backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)]"
        >
          <span className="[font-family:'Inter',Helvetica] font-medium text-[#ffffff66] text-sm tracking-[0] leading-5">
            FAQ
          </span>
        </Badge>

        <h2 className="[background:radial-gradient(50%_50%_at_44%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-[56px] text-center tracking-[-1.68px] leading-[56px]">
          <span className="text-[#ffffff] tracking-[-0.94px]">
            Your Burning{" "}
          </span>
          <span className="[font-family:'Jomolhari',Helvetica] text-[#ffffff] tracking-[-0.94px]">
            Questions, Answered:
          </span>
        </h2>

        <p className="max-w-[848px] [font-family:'Figtree',Helvetica] text-zinc-400 text-xl text-center tracking-[-0.40px] leading-7 font-normal">
          We know Web3 security can sound like a black box. That&apos;s why
          we&apos;ve answered the most important questions so you can explore
          how Cirius keeps your finances safe, smart, and future-ready.
        </p>
      </header>

      <div className="flex items-start gap-14 w-full">
        <div className="flex flex-col gap-4 flex-1">
          <Accordion type="single" collapsible className="flex flex-col gap-4">
            {leftColumnFaqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="flex flex-col items-start gap-4 p-6 rounded-xl overflow-hidden border border-solid border-[#1d1c20] shadow-regular-shadow-medium data-[state=open]:bg-transparent"
              >
                <AccordionTrigger className="flex items-center gap-4 w-full hover:no-underline [&[data-state=open]>svg]:hidden">
                  <span className="flex-1 text-left [font-family:'Inter',Helvetica] text-[#ffffff] text-base tracking-[-0.32px] leading-7 font-normal whitespace-pre-line">
                    {faq.question}
                  </span>
                  <PlusIcon className="w-5 h-5 shrink-0 text-white" />
                </AccordionTrigger>
                <AccordionContent></AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="flex flex-col gap-4 flex-1">
          <Accordion type="single" collapsible className="flex flex-col gap-4">
            {rightColumnFaqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="flex flex-col items-start gap-4 p-6 rounded-xl overflow-hidden border border-solid border-[#1d1c20] shadow-regular-shadow-medium data-[state=open]:bg-transparent"
              >
                <AccordionTrigger className="flex items-center gap-4 w-full hover:no-underline [&[data-state=open]>svg]:hidden">
                  <span className="flex-1 text-left [font-family:'Inter',Helvetica] text-[#ffffff] text-base tracking-[-0.32px] leading-7 font-normal whitespace-pre-line">
                    {faq.question}
                  </span>
                  <PlusIcon className="w-5 h-5 shrink-0 text-white" />
                </AccordionTrigger>
                <AccordionContent></AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
