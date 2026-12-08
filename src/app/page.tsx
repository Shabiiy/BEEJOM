import React from "react";
import Link from "next/link";
import Image from "next/image";
import { HomeHero } from "@/components/Hero";
import { TornSection } from "@/components/TornSection";
import { SplitText, FadeUp } from "@/components/SplitText";
import { SketchIcon } from "@/components/SketchIcon";
import { MagneticButton } from "@/components/MagneticButton";
import { JourneyStrip } from "@/components/JourneyStrip";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { Newsletter } from "@/components/Newsletter";
import { StoryVideoFeature } from "@/components/StoryVideoModal";
import { LAND_LIFE_PILLARS } from "@/data/site";
import { STAYS, EXPERIENCES } from "@/data/stay";
import { PROJECTS } from "@/data/ourWork";

export default function HomePage() {
  const homeExperiences = EXPERIENCES.slice(0, 4);

  return (
    <div className="bg-[#F6F0E4]">
      {/* 1. Pinned Expand Hero */}
      <HomeHero />

      {/* 2. Land, life and community (5 sketches) */}
      <TornSection id="land-life" surface="ivory" tearVariant={0} ambient>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-[72px] lg:px-14">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end md:gap-10">
            <SplitText
              as="h2"
              className="font-serif text-[46px] font-medium leading-[1.02] text-[#2F4728] md:text-[64px]"
            >
              Land, life and community.
            </SplitText>
            <FadeUp>
              <p className="max-w-[340px] text-[16px] leading-[1.6] text-[#40342D]">
                A place where people, animals and the land come together to create a simpler, richer way of living.
              </p>
            </FadeUp>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5 md:gap-9">
            {LAND_LIFE_PILLARS.map((pillar, i) => (
              <Link
                key={pillar.label}
                href={pillar.href}
                className="group block transition-transform duration-300 hover:-translate-y-1"
              >
                <SketchIcon kind={pillar.sketch} alt={pillar.alt} delay={i * 0.07} />
                <div className="mt-2 flex min-h-[44px] items-center justify-between border-t border-[#B9AD94] pt-2 font-serif text-[24px] text-[#40342D]">
                  <span>{pillar.label}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </TornSection>

      {/* 3. Our Story */}
      <TornSection surface="paper" tearVariant={1}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-[72px] lg:px-14">
          <StoryVideoFeature />
        </div>
      </TornSection>

      {/* 4. Stay (Gram Sanctuary + Shreevanam) */}
      <TornSection surface="ivory" tearVariant={2} ambient>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-[72px] lg:px-14">
          <div className="mb-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <FadeUp>
                <div className="eyebrow text-[#B56545]">Stay</div>
              </FadeUp>
              <SplitText
                as="h2"
                className="mt-2.5 font-serif text-[44px] font-medium leading-[1.02] text-[#2F4728] md:text-[60px]"
              >
                Stay a little closer to nature.
              </SplitText>
            </div>
            <FadeUp>
              <p className="max-w-[380px] text-[16px] leading-[1.6] text-[#40342D]">
                Two stays, one connected land. Rest, walk the farm and wake up to animals and a slower way of life.
              </p>
            </FadeUp>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {STAYS.map((stay) => (
              <Link
                key={stay.id}
                href={`/stay#${stay.slug}`}
                className="group relative block overflow-hidden rounded-[4px] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1"
              >
                <div className="relative aspect-[626/310] w-full overflow-hidden">
                  <Image
                    src={stay.image}
                    alt={stay.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1E1610]/85 via-[#1E1610]/20 to-transparent"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-5 pb-4 pt-10 text-white">
                  <div>
                    <b className="block font-serif text-[28px] font-medium leading-tight md:text-[30px]">
                      {stay.title}
                    </b>
                    <span className="mt-0.5 block text-[14px] text-white/90">{stay.shortDesc}</span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F6F0E4] text-[#2F4728] transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </TornSection>

      {/* 5. Experiences */}
      <TornSection surface="paper" tearVariant={3}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-[72px] lg:px-14">
          <div className="mb-8 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <div>
              <FadeUp>
                <div className="eyebrow text-[#B56545]">Experiences</div>
              </FadeUp>
              <SplitText
                as="h2"
                className="mt-2.5 font-serif text-[44px] font-medium leading-[1.02] text-[#2F4728] md:text-[60px]"
              >
                More than a visit.
              </SplitText>
            </div>
            <MagneticButton
              href="/stay#experiences"
              variant="forest"
              event="Visit"
              trackLabel="Home Explore Experiences"
            >
              Explore experiences
            </MagneticButton>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {homeExperiences.map((exp) => (
              <Link
                key={exp.id}
                href={`/visit?type=experience&topic=${encodeURIComponent(exp.title)}#enquire`}
                className="group relative block overflow-hidden rounded-[4px] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1"
              >
                <div className="relative aspect-[1.45] w-full overflow-hidden">
                  <Image
                    src={exp.image}
                    alt={exp.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 24vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1E1610]/80 via-transparent to-transparent"
                  />
                </div>
                <div className="touch-caption-visible absolute inset-x-0 bottom-0 flex items-center justify-between px-4 pb-3 pt-8 text-[15px] font-medium text-white">
                  <span>{exp.shortLabel}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </TornSection>

      {/* 6. Our Work (6 worlds on Deep Forest) */}
      <TornSection surface="forest" tearVariant={4} ambient>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-[72px] lg:px-14">
          <div className="mb-8 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <SplitText
              as="h2"
              className="font-serif text-[42px] font-medium leading-[1.02] text-[#F6F0E4] md:text-[56px]"
            >
              People, projects and a shared purpose.
            </SplitText>
            <MagneticButton
              href="/our-work"
              variant="outline-light"
              event="Visit"
              trackLabel="Home Explore Our Work"
            >
              Explore our work
            </MagneticButton>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {PROJECTS.map((proj) => (
              <Link
                key={proj.slug}
                href={`/our-work/${proj.slug}`}
                className="group relative block overflow-hidden rounded-[4px] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1"
              >
                <div className="relative aspect-[1.9] w-full overflow-hidden lg:aspect-[1.6]">
                  <Image
                    src={proj.image}
                    alt={proj.alt}
                    fill
                    sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 16vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1E1610]/85 via-[#1E1610]/15 to-transparent"
                  />
                </div>
                <div className="touch-caption-visible absolute inset-x-0 bottom-0 flex items-center justify-between px-3 pb-2.5 pt-6 text-[13px] font-medium text-white">
                  <span>{proj.title}</span>
                  <span
                    aria-hidden="true"
                    className="opacity-70 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                  >
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </TornSection>

      {/* 7. The Beejom Journey */}
      <TornSection surface="ivory" tearVariant={5}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-[72px] lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">The Beejom journey</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-8 mt-2.5 font-serif text-[42px] font-medium leading-[1.05] text-[#2F4728] md:text-[56px]"
          >
            Every door leads into the same place.
          </SplitText>
          <JourneyStrip />
        </div>
      </TornSection>

      {/* 8. Store & Stories + Marquee */}
      <TornSection surface="paper" tearVariant={6}>
        <div className="mx-auto max-w-[1440px] space-y-14 px-5 py-16 md:px-10 md:py-[72px] lg:px-14">
          {/* Row 1: Store */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[380px_1fr] lg:gap-12">
            <div>
              <FadeUp>
                <div className="eyebrow text-[#B56545]">Store</div>
              </FadeUp>
              <SplitText
                as="h2"
                className="mt-3 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
              >
                A piece of Beejom, made to take home.
              </SplitText>
              <p className="mb-5 mt-3 text-[16px] leading-[1.6] text-[#40342D]">
                Farm products, textiles, pottery and more.
              </p>
              <MagneticButton
                href="/store"
                variant="forest"
                event="Shop"
                trackLabel="Home Explore Store"
              >
                Explore the store
              </MagneticButton>
            </div>

            <Link
              href="/store"
              className="group relative block aspect-[1288/320] overflow-hidden rounded-[4px]"
            >
              <Image
                src="/images/store/banner.jpg"
                alt="Beejom pottery, farm harvest and handwoven textiles"
                fill
                sizes="(max-width: 1024px) 100vw, 62vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
              />
            </Link>
          </div>

          {/* Row 2: Stories */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[380px_1fr] lg:gap-12">
            <div>
              <FadeUp>
                <div className="eyebrow text-[#B56545]">Stories</div>
              </FadeUp>
              <SplitText
                as="h2"
                className="mt-3 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
              >
                Stories from the ground.
              </SplitText>
              <div className="mt-5">
                <MagneticButton
                  href="/stories"
                  variant="maroon"
                  event="Visit"
                  trackLabel="Home Read Stories"
                >
                  Read the stories
                </MagneticButton>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { label: "People", img: "/images/stories/people.jpg", cat: "People and artisans" },
                { label: "The seasons", img: "/images/stories/seasons.jpg", cat: "Seasonal stories" },
                { label: "Craft", img: "/images/stories/craft.jpg", cat: "Bunkar, Potternama, Strijan" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={`/stories?category=${encodeURIComponent(item.cat)}`}
                  className="group relative block aspect-[1.5] overflow-hidden rounded-[4px]"
                >
                  <Image
                    src={item.img}
                    alt={`${item.label} stories`}
                    fill
                    sizes="(max-width: 640px) 100vw, 22vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1E1610]/75 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 pb-2.5 text-[14px] font-medium text-white">
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <MarqueeStrip />
      </TornSection>

      {/* 9. The gate is open CTA + Newsletter */}
      <TornSection surface="maroon" tearVariant={7}>
        <div className="relative">
          <Image
            src="/images/hero-farm.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[50%_70%]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#281010]/70" />

          <div className="relative z-[1] mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 px-5 py-20 text-white md:flex-row md:items-center md:px-10 md:py-[90px] lg:px-14">
            <div>
              <SplitText
                as="h2"
                className="font-serif text-[46px] font-medium leading-[1.02] md:text-[64px]"
              >
                The gate is open.
              </SplitText>
              <p className="mb-6 mt-2.5 text-[16px] text-white/90">
                Come, explore, stay, learn and be part of Beejom.
              </p>
              <MagneticButton
                href="/visit"
                variant="mustard"
                event="Visit"
                trackLabel="Home Bottom Plan Your Visit"
              >
                Plan your visit
              </MagneticButton>
            </div>

            <Newsletter description="Join the Beejom community. Stories, seasonal updates and what is happening on the farm." />
          </div>
        </div>
      </TornSection>
    </div>
  );
}
