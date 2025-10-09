import { MinusIcon, PlusIcon } from "lucide-react";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";
import { Badge } from "../../../../components/ui/badge";

const faqItems = [
  {
    id: "item-1",
    question: "I'm already banned. Can this help?",
    answer:
      "If your account is already banned with a provider, opening a new, compliant account in a different jurisdiction may still be possible. We help structure a clean application with proper KYB/KYC, fresh supporting docs, and risk-aligned operational flows. Note: this does not reverse old bans or guarantee approval.",
  },
  {
    id: "item-2",
    question: "How do I maintain control with a nominee?",
    answer:
      "You keep control via notarized service agreements, powers of attorney (limited and revocable), board resolutions, and banking mandates that define who can act and how. We separate beneficial ownership from day-to-day representation while documenting your rights and protections.",
  },
  {
    id: "item-3",
    question: "What about taxes in my country?",
    answer:
      "A foreign entity or account doesn’t eliminate home-country tax duties. You should obtain advice from a licensed tax professional in your jurisdiction regarding CFC rules, permanent establishment, and reporting (e.g., CRS/FATCA). We can coordinate with your advisor to align structure and filings.",
  },
  {
    id: "item-4",
    question: "Is my money safe?",
    answer:
      "Funds remain in accounts under regulated institutions. Safety depends on proper onboarding, clear mandates, and internal controls (multi-user approvals, hardware keys, and role-based access). We set up dual-control payouts, activity logs, and contingency access so no single person can move funds alone.",
  },
  {
    id: "item-5",
    question: "Why is HK PayPal better?",
    answer:
      "Hong Kong entities often benefit from broader currency support, robust merchant tooling, and strong banking rails (e.g., faster settlements and multi-currency balances). Approval still depends on your risk profile, product category, and compliance quality.",
  },
];

export const FaqSection = (): JSX.Element => {
  return (
  <section className="flex flex-col sm:flex-row w-full items-start justify-center gap-10 sm:gap-14 px-5 sm:px-[120px] py-14 sm:py-20">
  {/* Left: Header content */}
  <div className="flex flex-col items-start gap-4 sm:flex-1 w-full">
    <Badge className="inline-flex items-center pl-[15px] pr-[13.75px] pt-[5px] pb-[7px] bg-[#ffffff01] rounded-[32px] border border-solid border-[#4c2f8c] shadow-[inset_0px_-7px_11px_#a48fff1f] backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)] h-auto">
      <span className="justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#ffffff66] text-sm tracking-[0] leading-5 whitespace-nowrap">
        FAQ
      </span>
    </Badge>

    <h2 className="text-[32px] leading-[53px] sm:text-[56px] sm:leading-[56px] font-normal tracking-[-1.68px] font-['Inter'] text-transparent bg-clip-text bg-[radial-gradient(50%_50%_at_44%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)]">
      Your Burning <br className="hidden sm:block" />
      Questions, Answered:
    </h2>

    <p className="[font-family:'Figtree',Helvetica] text-zinc-400 text-sm sm:text-base tracking-[-0.32px] leading-6 sm:leading-7 font-normal">
      We know Web3 security can sound like a black box. That&apos;s why
      we&apos;ve answered the most important questions so you can explore
      how Cirius keeps your finances safe, smart, and future-ready.
    </p>
  </div>

  {/* Right: Accordion content */}
  <div className="flex flex-col gap-4 sm:flex-1 w-full">
    <Accordion
      type="single"
      collapsible
      className="flex flex-col gap-4 w-full"
    >
      {faqItems.map((item) => (
        <AccordionItem
          key={item.id}
          value={item.id}
          className="flex flex-col items-start gap-4 p-4 sm:p-6 rounded-xl overflow-hidden border border-solid border-[#1d1c20] shadow-regular-shadow-medium"
        >
          <AccordionTrigger className="group flex items-center gap-4 w-full [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-sm sm:text-base tracking-[-0.32px] leading-6 sm:leading-7 hover:no-underline [&>svg:last-child]:hidden">
            <span className="flex-1 text-left">{item.question}</span>

            <PlusIcon className="w-5 h-5 shrink-0 transition duration-200 group-data-[state=open]:hidden" />
            <MinusIcon className="w-5 h-5 shrink-0 transition duration-200 hidden group-data-[state=open]:block" />
          </AccordionTrigger>

          <AccordionContent className="[font-family:'Figtree',Helvetica] text-zinc-400 text-sm leading-6">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </div>
</section>

  );
};
