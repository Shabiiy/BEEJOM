"use client";

import React, { useState } from "react";
import { TornSection } from "./TornSection";
import { SplitText, FadeUp } from "./SplitText";
import { EnquiryForm } from "./EnquiryForm";
import { ProcessSteps } from "./ProcessSteps";
import { Newsletter } from "./Newsletter";
import { SITE_CONFIG } from "@/data/site";
import { ENQUIRY_TYPES, FOLLOW_CHANNELS, VISIT_STEPS, type EnquiryTypeId } from "@/data/visit";

interface VisitClientProps {
  initialType: EnquiryTypeId;
  initialTopic: string;
}

export function VisitClient({ initialType, initialTopic }: VisitClientProps) {
  const [activeType, setActiveType] = useState<EnquiryTypeId>(initialType);
  const [showNewsletter, setShowNewsletter] = useState(false);

  const selectAndScroll = (type: EnquiryTypeId) => {
    setActiveType(type);
    const el = document.getElementById("enquire");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Pick what you need */}
      <TornSection surface="ivory" tearVariant={2} ambient>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">Enquire</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-6 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
          >
            Pick what you need.
          </SplitText>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ENQUIRY_TYPES.map((item) => {
              const selected = activeType === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectAndScroll(item.id)}
                  className={`group rounded-[4px] bg-[#FBF7EE] p-[22px] text-left text-[15px] leading-[1.55] ring-2 transition-all duration-300 hover:-translate-y-1 ${
                    selected ? "ring-[#D7A62A]" : "ring-transparent"
                  }`}
                >
                  <div className="font-serif text-[28px] text-[#2F4728]">{item.title}</div>
                  <div className="mt-1 text-[#40342D]/85">{item.subtitle}</div>
                  <div className="mt-3 inline-flex items-center gap-1 font-semibold text-[#5A2525]">
                    <span>{item.ctaLabel}</span>
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </TornSection>

      {/* Map + Enquiry Form */}
      <TornSection id="enquire" surface="paper" tearVariant={5}>
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-16 md:grid-cols-2 md:gap-12 md:px-10 md:py-20 lg:px-14">
          <div className="flex min-h-[380px] flex-col items-center justify-center rounded-[4px] bg-[#FBF7EE] p-8 text-center">
            <span className="placeholder-tag text-[15px]">{SITE_CONFIG.contact.mapPin}</span>
            <p className="mt-3 max-w-xs text-[14px] text-[#40342D]/75">
              Exact location pin and arrival directions will be embedded here once supplied.
            </p>
          </div>

          <div>
            <EnquiryForm initialType={activeType} initialTopic={initialTopic} />
          </div>
        </div>
      </TornSection>

      {/* 4-step Visit Flow */}
      <TornSection surface="forest" tearVariant={7}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <ProcessSteps steps={VISIT_STEPS} columns={4} darkSurface />
        </div>
      </TornSection>

      {/* Follow */}
      <TornSection surface="ivory" tearVariant={8}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">Follow</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-6 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
          >
            Stay in touch.
          </SplitText>
          <div className="flex flex-wrap gap-2.5">
            {FOLLOW_CHANNELS.map((ch) =>
              ch.label === "Newsletter" ? (
                <button
                  key={ch.label}
                  type="button"
                  onClick={() => setShowNewsletter((v) => !v)}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#B9AD94] px-5 text-[14px] text-[#40342D] transition-colors hover:border-[#2F4728] hover:bg-[#FBF7EE]"
                >
                  {ch.label}
                </button>
              ) : (
                <a
                  key={ch.label}
                  href={ch.href}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#B9AD94] px-5 text-[14px] text-[#40342D] transition-colors hover:border-[#2F4728] hover:bg-[#FBF7EE]"
                >
                  {ch.label}
                </a>
              )
            )}
          </div>

          {showNewsletter && (
            <div className="mt-6 rounded-[6px] bg-[#5A2525] p-6 text-white">
              <Newsletter description="Join the Beejom community for stories and seasonal updates." />
            </div>
          )}
        </div>
      </TornSection>
    </>
  );
}
