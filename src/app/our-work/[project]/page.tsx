import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/Hero";
import { TornSection } from "@/components/TornSection";
import { ProcessSteps } from "@/components/ProcessSteps";
import { SketchIcon } from "@/components/SketchIcon";
import { SplitText, FadeUp } from "@/components/SplitText";
import { MagneticButton } from "@/components/MagneticButton";
import { PROJECTS } from "@/data/ourWork";
import { STORIES } from "@/data/stories";
import { PRODUCTS } from "@/data/store";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ project: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ project: string }>;
}): Promise<Metadata> {
  const { project: slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: `${project.headline} ${project.summary}`,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ project: string }>;
}) {
  const { project: slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const relatedStories = STORIES.filter(
    (s) => s.relatedWorkSlug === project.slug || s.category === project.relatedStoryCategory
  ).slice(0, 3);
  const relatedProducts = PRODUCTS.filter((p) => p.relatedProjectSlug === project.slug).slice(0, 4);

  return (
    <div className="bg-[#F6F0E4]">
      <PageHero
        eyebrow={project.eyebrow}
        headline={project.headline}
        subtitle={project.summary}
        ctaLabel="Visit this project"
        ctaHref={`/visit?type=experience&topic=${encodeURIComponent(project.title)}#enquire`}
        images={[{ src: project.image, alt: project.alt, aspectClass: "aspect-[1.4]" }]}
      />

      {/* Detail sections */}
      <TornSection surface="ivory" tearVariant={1} ambient>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <div className="mb-10 flex items-center gap-6">
            <div className="w-28 shrink-0">
              <SketchIcon kind={project.sketch} className="h-[80px] w-full" />
            </div>
            <div>
              <div className="eyebrow text-[#B56545]">Inside {project.title}</div>
              <SplitText as="h2" className="mt-1 font-serif text-[40px] font-medium text-[#2F4728] md:text-[50px]">
                How this world works.
              </SplitText>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {project.detailSections.map((sec) => (
              <div key={sec.heading} className="rounded-[4px] bg-[#FBF7EE] p-6">
                <h3 className="font-serif text-[28px] font-medium text-[#2F4728]">{sec.heading}</h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#40342D]">
                  {sec.isPlaceholder ? <span className="placeholder-tag">{sec.body}</span> : sec.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </TornSection>

      {/* Dung Ho!! cycle if present */}
      {project.journeySteps && (
        <TornSection surface="forest" tearVariant={2}>
          <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
            <FadeUp>
              <div className="eyebrow text-[#EBC66A]">Process sequence</div>
            </FadeUp>
            <SplitText as="h2" className="mb-8 mt-2 font-serif text-[40px] font-medium text-[#F6F0E4] md:text-[52px]">
              Animal, waste, process, soil, plant.
            </SplitText>
            <ProcessSteps steps={project.journeySteps} columns={5} showSketches darkSurface />
          </div>
        </TornSection>
      )}

      {/* Related products if any */}
      {relatedProducts.length > 0 && (
        <TornSection surface="paper" tearVariant={4}>
          <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="eyebrow text-[#B56545]">From {project.title}</div>
                <SplitText as="h2" className="mt-2 font-serif text-[40px] font-medium text-[#2F4728] md:text-[48px]">
                  Made in this world.
                </SplitText>
              </div>
              <Link
                href={project.relatedStoreCategory ? `/store/category/${project.relatedStoreCategory}` : "/store"}
                className="inline-flex min-h-[44px] items-center font-semibold text-[#5A2525] underline decoration-[#B9AD94] underline-offset-4"
              >
                View all in store →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((prod) => (
                <ProductCard key={prod.slug} product={prod} />
              ))}
            </div>
          </div>
        </TornSection>
      )}

      {/* Cross-links: Related stories & Stay */}
      <TornSection surface="ivory" tearVariant={5}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <div className="eyebrow text-[#B56545]">Connected across Beejom</div>
          <SplitText as="h2" className="mb-6 mt-2 font-serif text-[40px] font-medium text-[#2F4728] md:text-[48px]">
            Continue exploring.
          </SplitText>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedStories.map((st) => (
              <Link
                key={st.slug}
                href={`/stories/${st.slug}`}
                className="group block rounded-[4px] bg-[#FBF7EE] p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="eyebrow text-[#B56545]">{st.category}</div>
                <div className="mt-2 font-serif text-[26px] text-[#2F4728]">
                  <span className="placeholder-tag">{st.title}</span>
                </div>
                <p className="mt-2 text-[14px] text-[#40342D]/85">{st.summary}</p>
                <span className="mt-3 inline-block text-[14px] font-semibold text-[#5A2525]">
                  Read story →
                </span>
              </Link>
            ))}
            <Link
              href={project.relatedStaySlug ? `/stay#${project.relatedStaySlug}` : "/stay"}
              className="group block rounded-[4px] bg-[#EDE4D0] p-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="eyebrow text-[#B56545]">Stay nearby</div>
              <div className="mt-2 font-serif text-[26px] text-[#2F4728]">
                Wake up beside {project.title}
              </div>
              <p className="mt-2 text-[14px] text-[#40342D]/85">
                Walk the fields, meet the makers and stay at Beejom.
              </p>
              <span className="mt-3 inline-block text-[14px] font-semibold text-[#5A2525]">
                Explore stays →
              </span>
            </Link>
          </div>
        </div>
      </TornSection>

      {/* Bottom CTA */}
      <TornSection surface="maroon" tearVariant={7}>
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-5 py-20 text-white md:flex-row md:items-center md:px-10 lg:px-14">
          <div>
            <SplitText as="h2" className="font-serif text-[44px] font-medium leading-none md:text-[56px]">
              Experience {project.title} in person.
            </SplitText>
            <p className="mt-2.5 text-[16px] text-white/90">
              All six projects live together on one connected land.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <MagneticButton href="/our-work" variant="ivory" showArrow={false}>
              All six worlds
            </MagneticButton>
            <MagneticButton
              href={`/visit?type=experience&topic=${encodeURIComponent(project.title)}#enquire`}
              variant="mustard"
              event="Visit"
              trackLabel={`Project Detail Visit ${project.title}`}
            >
              Plan a visit
            </MagneticButton>
          </div>
        </div>
      </TornSection>
    </div>
  );
}
