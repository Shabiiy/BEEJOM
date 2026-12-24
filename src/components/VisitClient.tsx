"use client";

import React, { useState } from "react";
import { TornSection } from "./TornSection";
import { SplitText, FadeUp } from "./SplitText";
import { EnquiryForm } from "./EnquiryForm";
import { ProcessSteps } from "./ProcessSteps";
import { LivingSeedPath } from "./LivingSeedPath";
import { CounterParallaxItem } from "./CounterParallaxColumns";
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
      <TornSection surface="ivory" edge="curve" ambient>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">Enquire</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-8 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
          >
            Pick what you need.
          </SplitText>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ENQUIRY_TYPES.map((item, idx) => {
              const selected = activeType === item.id;
              return (
                <CounterParallaxItem key={item.id} offset={idx % 2 === 0 ? 10 : -10}>
                  <button
                    type="button"
                    onClick={() => selectAndScroll(item.id)}
                    className={`group h-full w-full rounded-[12px] border bg-[#FBF7EE] p-6 text-left text-[15px] leading-[1.55] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_34px_rgba(42,29,16,0.09)] ${
                      selected
                        ? "border-[#F0C32A] ring-2 ring-[#F0C32A]"
                        : "border-[#B9AD94]/35 hover:border-[#2F4728]/35"
                    }`}
                  >
                    <div className="font-serif text-[30px] leading-tight text-[#2F4728]">{item.title}</div>
                    <div className="mt-1.5 text-[#40342D]/85">{item.subtitle}</div>
                    <div className="mt-4 inline-flex items-center gap-1.5 font-semibold text-[#5A2525]">
                      <span>{item.ctaLabel}</span>
                      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </button>
                </CounterParallaxItem>
              );
            })}
          </div>
        </div>
      </TornSection>

      {/* Map + Enquiry Form */}
      <TornSection id="enquire" surface="paper" edge="flat">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-16 md:grid-cols-2 md:gap-12 md:px-10 md:py-24 lg:px-14">
          <div className="relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden rounded-[12px] border border-[#B9AD94]/40 bg-[#FBF7EE] p-8 text-center">
            <div aria-hidden="true" className="relative mb-6 flex h-20 w-20 items-center justify-center">
              <span className="pulse-halo absolute inset-0 rounded-full border-2 border-[#B56545]/50" />
              <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#2F4728] text-[18px] text-[#F0C32A] shadow-md">
                ◎
              </span>
            </div>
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
      <TornSection surface="forest" edge="arch">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-14">
          <LivingSeedPath orientation="horizontal" dark className="mb-8" />
          <ProcessSteps steps={VISIT_STEPS} columns={4} darkSurface />
        </div>
      </TornSection>

      {/* Follow */}
      <TornSection surface="ivory" edge="diagonal">
        <div className="mx-auto max-w-[1440px] px-5 pb-28 pt-16 md:px-10 md:pb-32 md:pt-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">Follow</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-6 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
          >
            Stay in touch.
          </SplitText>
          <div className="flex flex-wrap gap-3">
            {FOLLOW_CHANNELS.map((ch) =>
              ch.label === "Newsletter" ? (
                <button
                  key={ch.label}
                  type="button"
                  onClick={() => setShowNewsletter((v) => !v)}
                  className="inline-flex min-h-[46px] items-center rounded-full border border-[#B9AD94] px-5 text-[14px] font-medium text-[#40342D] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2F4728] hover:bg-[#FBF7EE]"
                >
                  {ch.label}
                </button>
              ) : (
                <a
                  key={ch.label}
                  href={ch.href}
                  className="inline-flex min-h-[46px] items-center rounded-full border border-[#B9AD94] px-5 text-[14px] font-medium text-[#40342D] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2F4728] hover:bg-[#FBF7EE]"
                >
                  {ch.label}
                </a>
              )
            )}
          </div>

          {showNewsletter && (
            <div className="mt-8 rounded-[10px] bg-[#5A2525] p-6 text-white md:p-8">
              <Newsletter description="Join the Beejom community for stories and seasonal updates." />
            </div>
          )}
        </div>
      </TornSection>
    </>
  );
}
