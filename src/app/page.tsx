import React from "react";
import Link from "next/link";
import { HomeHero } from "@/components/Hero";
import { TornSection } from "@/components/TornSection";
import { SplitText, FadeUp } from "@/components/SplitText";
import { ScrollRevealText } from "@/components/ScrollRevealText";
import { LandLifePillars } from "@/components/LandLifePillars";
import { EcosystemExplorer } from "@/components/EcosystemExplorer";
import { StaysExpandTheater } from "@/components/StaysExpandTheater";
import { HorizontalGallery, type GallerySlide } from "@/components/HorizontalGallery";
import { ParallaxPlate } from "@/components/ParallaxPlate";
import { KineticRibbon } from "@/components/KineticRibbon";
import { AmbientWatermark } from "@/components/AmbientWatermark";
import { CounterParallaxItem } from "@/components/CounterParallaxColumns";
import { WorldShowcase } from "@/components/WorldShowcase";
import { MagneticButton } from "@/components/MagneticButton";
import { JourneyStrip } from "@/components/JourneyStrip";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { Newsletter } from "@/components/Newsletter";
import { StoryVideoFeature } from "@/components/StoryVideoModal";
import { STAYS, EXPERIENCES } from "@/data/stay";
import { PROJECTS } from "@/data/ourWork";

const EXPERIENCE_SLIDES: GallerySlide[] = EXPERIENCES.map((exp, idx) => ({
  id: exp.id,
  eyebrow: "Experience",
  title: exp.title,
  caption: "Sensory, unhurried time on the land — ask us for seasonal slots.",
  href: `/visit?type=experience&topic=${encodeURIComponent(exp.title)}#enquire`,
  image: exp.image,
  alt: exp.alt,
  aspect: idx % 3 === 0 ? "tall" : idx % 3 === 1 ? "wide" : "square",
}));

export default function HomePage() {
  return (
    <div className="bg-[#F6F0E4]">
      {/* 1. Pinned Expand Hero — UNTOUCHED as requested */}
      <HomeHero />

      {/* 2. Land, life & community — Signature torn entry with drifting watermark + floating sketch-to-photo pillars */}
      <TornSection id="land-life" surface="ivory" edge="torn" tearVariant={0} ambient>
        <AmbientWatermark text="LIVING LAND" className="absolute inset-x-0 top-6 z-0" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28 lg:px-14">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
            <ScrollRevealText
              as="h2"
              text="A place where people, animals and the land come together to create a simpler, richer way of living."
              accentWords={["people,", "animals", "land"]}
              className="font-serif text-[36px] font-medium leading-[1.12] text-[#2F4728] sm:text-[46px] lg:text-[58px]"
            />
            <FadeUp delay={0.1}>
              <div className="eyebrow text-[#B56545]">Land, life &amp; community</div>
              <p className="mt-2.5 text-[16px] leading-[1.65] text-[#40342D]/90">
                Hover or tap any sketch to peek inside the living ecosystem behind it.
              </p>
            </FadeUp>
          </div>

          <LandLifePillars />
        </div>
      </TornSection>

      {/* Kinetic editorial ribbon bridging into Ecosystem Explorer */}
      <KineticRibbon
        words={["Soil", "Sanctuary", "Loom", "Clay", "Harvest", "Community"]}
        tone="paper"
        direction="left"
      />

      {/* 3. Scroll-Expanding 6-Realm Beejom Ecosystem Theater */}
      <EcosystemExplorer />

      {/* 4. Twin Full-Bleed Scroll-Expanding Stays Theater */}
      <TornSection surface="ivory" edge="curve">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 pb-12 pt-20 md:flex-row md:items-end md:px-10 md:pb-14 md:pt-24 lg:px-14">
          <div>
            <FadeUp>
              <div className="eyebrow text-[#B56545]">Stay</div>
            </FadeUp>
            <SplitText
              as="h2"
              className="mt-2.5 font-serif text-[46px] font-medium leading-[0.98] text-[#2F4728] md:text-[66px] lg:text-[78px]"
            >
              Stay a little closer to nature.
            </SplitText>
          </div>
          <MagneticButton
            href="/stay"
            variant="forest"
            event="Book"
            trackLabel="Home View All Stays"
          >
            Explore both stays
          </MagneticButton>
        </div>
      </TornSection>

      <StaysExpandTheater stays={STAYS} />

      {/* 5. Pinned Horizontal Scrolling Experiences Gallery with internal counter-parallax */}
      <TornSection surface="paper" edge="arch">
        <HorizontalGallery
          slides={EXPERIENCE_SLIDES}
          eyebrow="Experiences"
          heading="More than a visit."
          ctaLabel="All experiences"
          ctaHref="/stay#experiences"
        />
      </TornSection>

      {/* 6. Scroll-Portal Aerial Film Interlude */}
      <TornSection surface="forest" edge="diagonal">
        <StoryVideoFeature variant="banner" />
      </TornSection>

      {/* 7. SIX DISTINCT ANIMATED WORLDS — each with its own palette, geometry and scroll choreography */}
      <section aria-label="Our Work — Six Distinct Worlds" className="bg-[#1B2D18]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 pb-4 pt-20 text-[#F6F0E4] md:flex-row md:items-end md:px-10 md:pt-24 lg:px-14">
          <div>
            <FadeUp>
              <div className="eyebrow text-[#F0C32A]">Our Work · Six Distinct Worlds</div>
            </FadeUp>
            <SplitText
              as="h2"
              className="mt-2.5 font-serif text-[46px] font-medium leading-[0.96] text-[#F6F0E4] md:text-[66px] lg:text-[78px]"
            >
              Six worlds, no two alike.
            </SplitText>
          </div>
          <MagneticButton
            href="/our-work"
            variant="mustard"
            event="Visit"
            trackLabel="Home Explore Our Work"
          >
            Explore all six
          </MagneticButton>
        </div>

        {PROJECTS.map((project, idx) => (
          <WorldShowcase key={project.slug} project={project} index={idx} mode="home" />
        ))}
      </section>

      {/* Second Kinetic Ribbon linking the Six Worlds back to the Beejom Journey */}
      <KineticRibbon
        words={["Six Worlds", "One Breathing Land", "Come Closer"]}
        tone="ivory"
        direction="right"
      />

      {/* 8. The Beejom Journey (glowing seed orb travelling across 7 doors) */}
      <TornSection surface="ivory" edge="flat">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-24 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">The Beejom journey</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-10 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[62px]"
          >
            Every door leads into the same place.
          </SplitText>
          <JourneyStrip />
        </div>
      </TornSection>

      {/* 9. Store 3-Plane Z-Depth Collage + Stories Magazine Cover Spread + Dual Marquee */}
      <TornSection surface="paper" edge="curve">
        <div className="mx-auto max-w-[1440px] space-y-28 px-5 py-20 md:px-10 md:py-28 lg:px-14">
          {/* Store Z-Depth Floating Gallery */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <FadeUp>
                <div className="eyebrow text-[#B56545]">Store</div>
              </FadeUp>
              <SplitText
                as="h2"
                className="mt-3 font-serif text-[46px] font-medium leading-[0.98] text-[#2F4728] md:text-[64px]"
              >
                A piece of Beejom, to take home.
              </SplitText>
              <p className="mb-7 mt-4 max-w-[380px] text-[16px] leading-[1.65] text-[#40342D]/90">
                Hand-thrown clay, sunlit handloom textiles and seasonal pantry harvests — each carrying a maker&apos;s story.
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

            <div className="grid grid-cols-12 items-center gap-4 md:gap-6">
              <CounterParallaxItem offset={24} className="col-span-7">
                <Link href="/store/category/potternama" className="group block">
                  <ParallaxPlate
                    src="/images/store/pottery-lantern.jpg"
                    alt="Handcrafted Potternama terracotta hut lantern"
                    aspectClass="aspect-[4/4.6]"
                    direction="zoom"
                    scrim="bottom"
                    sizes="(max-width: 1024px) 58vw, 36vw"
                    className="shadow-[0_22px_50px_rgba(42,29,16,0.16)]"
                  >
                    <span className="absolute bottom-4 left-4 rounded-full bg-[#FBF7EE]/92 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F4728]">
                      Potternama →
                    </span>
                  </ParallaxPlate>
                </Link>
              </CounterParallaxItem>
              <CounterParallaxItem offset={-26} className="col-span-5 flex flex-col gap-4 md:gap-5">
                <Link href="/store/category/bunkar" className="group block">
                  <ParallaxPlate
                    src="/images/store/textiles.jpg"
                    alt="Handwoven Bunkar cotton cloth"
                    aspectClass="aspect-[1/1]"
                    scrim="bottom"
                    sizes="(max-width: 1024px) 40vw, 24vw"
                    className="shadow-[0_16px_36px_rgba(42,29,16,0.14)]"
                  >
                    <span className="absolute bottom-3 left-3 rounded-full bg-[#FBF7EE]/92 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F4728]">
                      Bunkar →
                    </span>
                  </ParallaxPlate>
                </Link>
                <Link href="/store/category/strijan" className="group block">
                  <ParallaxPlate
                    src="/images/store/strijan-scarf.jpg"
                    alt="Hand-knitted Strijan wool scarf"
                    aspectClass="aspect-[1/1]"
                    scrim="bottom"
                    sizes="(max-width: 1024px) 40vw, 24vw"
                    className="shadow-[0_16px_36px_rgba(42,29,16,0.14)]"
                  >
                    <span className="absolute bottom-3 left-3 rounded-full bg-[#FBF7EE]/92 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F4728]">
                      Strijan →
                    </span>
                  </ParallaxPlate>
                </Link>
              </CounterParallaxItem>
            </div>
          </div>

          {/* Stories Magazine Cover Spread with opposing drift */}
          <div>
            <div className="mb-10 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
              <div>
                <FadeUp>
                  <div className="eyebrow text-[#B56545]">Stories</div>
                </FadeUp>
                <SplitText
                  as="h2"
                  className="mt-2.5 font-serif text-[46px] font-medium leading-[0.98] text-[#2F4728] md:text-[64px]"
                >
                  Stories from the ground.
                </SplitText>
              </div>
              <MagneticButton
                href="/stories"
                variant="maroon"
                event="Visit"
                trackLabel="Home Read Stories"
              >
                Read all stories
              </MagneticButton>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12">
              <CounterParallaxItem offset={16} className="md:col-span-7">
                <Link
                  href="/stories?category=People%20and%20artisans"
                  className="group block h-full"
                >
                  <ParallaxPlate
                    src="/images/stories/people.jpg"
                    alt="People and artisans at Beejom"
                    aspectClass="aspect-[16/10] w-full md:aspect-auto md:h-full md:min-h-[440px]"
                    scrim="bottom"
                    sizes="(max-width: 768px) 100vw, 56vw"
                  >
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-9">
                      <div className="eyebrow text-[#F0C32A]">People &amp; Artisans</div>
                      <div className="mt-2 max-w-[560px] font-serif text-[32px] font-medium leading-tight md:text-[42px]">
                        Voices from the looms, fields and courtyard.
                      </div>
                    </div>
                  </ParallaxPlate>
                </Link>
              </CounterParallaxItem>

              <CounterParallaxItem offset={-18} className="grid grid-cols-1 gap-6 md:col-span-5">
                {[
                  {
                    label: "The seasons",
                    sub: "Golden light, harvests and rain-fed growth",
                    img: "/images/stories/seasons.jpg",
                    cat: "Seasonal stories",
                  },
                  {
                    label: "Craft",
                    sub: "Clay, warp threads and handmade care",
                    img: "/images/stories/craft.jpg",
                    cat: "Bunkar, Potternama, Strijan",
                  },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={`/stories?category=${encodeURIComponent(item.cat)}`}
                    className="group block"
                  >
                    <ParallaxPlate
                      src={item.img}
                      alt={`${item.label} stories`}
                      aspectClass="aspect-[16/9]"
                      scrim="bottom"
                      sizes="(max-width: 768px) 100vw, 40vw"
                    >
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                        <div>
                          <div className="font-serif text-[30px] leading-none">{item.label}</div>
                          <div className="mt-1 text-[13px] text-white/85">{item.sub}</div>
                        </div>
                        <span
                          aria-hidden="true"
                          className="text-[20px] text-[#F0C32A] transition-transform duration-300 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </div>
                    </ParallaxPlate>
                  </Link>
                ))}
              </CounterParallaxItem>
            </div>
          </div>
        </div>

        <MarqueeStrip showPhotoReel />
      </TornSection>

      {/* 10. Closing "The gate is open." CTA + Newsletter (all logo-yellow, zero image — flows seamlessly into Footer) */}
      <TornSection surface="yellow" edge="curve">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 pb-5 pt-7 text-[#2A1D10] md:flex-row md:items-center md:px-10 md:pb-6 md:pt-8 lg:px-14">
          <div className="max-w-[540px]">
            <div className="eyebrow text-[#5A2525]">Visit Beejom</div>
            <SplitText
              as="h2"
              className="mt-1 font-serif text-[34px] font-medium leading-[1.02] text-[#2A1D10] md:text-[44px]"
            >
              The gate is open.
            </SplitText>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <p className="text-[15px] leading-[1.45] text-[#2A1D10]/85">
                Come, explore, stay, learn and be part of Beejom.
              </p>
              <MagneticButton
                href="/visit"
                variant="forest"
                event="Visit"
                trackLabel="Home Bottom Plan Your Visit"
                className="px-5 py-2.5 text-[14px]"
              >
                Plan your visit
              </MagneticButton>
            </div>
          </div>

          <Newsletter
            onYellow
            description="Stories, seasonal updates and what is happening on the farm."
          />
        </div>
      </TornSection>
    </div>
  );
}
