import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectOpening } from "@/components/ProjectOpening";
import { ProjectWorldBody } from "@/components/ProjectWorldBody";
import { TornSection } from "@/components/TornSection";
import { ProcessSteps } from "@/components/ProcessSteps";
import { LivingSeedPath } from "@/components/LivingSeedPath";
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
      <ProjectOpening project={project} />

      {/* Distinct world-specific body layout (no repeated 3-col template) */}
      <ProjectWorldBody project={project} />

      {/* Dung Ho!! cycle if present */}
      {project.journeySteps && (
        <TornSection surface="forest" edge="arch">
          <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
            <FadeUp>
              <div className="eyebrow text-[#F0C32A]">Process sequence</div>
            </FadeUp>
            <SplitText as="h2" className="mb-6 mt-2 font-serif text-[40px] font-medium text-[#F6F0E4] md:text-[52px]">
              Animal, waste, process, soil, plant.
            </SplitText>
            <LivingSeedPath orientation="horizontal" dark className="mb-8" />
            <ProcessSteps steps={project.journeySteps} columns={5} showSketches darkSurface />
          </div>
        </TornSection>
      )}

      {/* Related products if any */}
      {relatedProducts.length > 0 && (
        <TornSection surface="paper" edge="flat">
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
      <TornSection surface="ivory" edge="diagonal">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <div className="eyebrow text-[#B56545]">Connected across Beejom</div>
          <SplitText as="h2" className="mb-6 mt-2 font-serif text-[40px] font-medium text-[#2F4728] md:text-[48px]">
            Continue exploring.
          </SplitText>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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

      {/* Bottom CTA — seamless logo-yellow flowing into Footer */}
      <TornSection surface="yellow" edge="curve">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-5 pb-4 pt-6 text-[#2A1D10] md:flex-row md:items-center md:px-10 md:pb-5 md:pt-7 lg:px-14">
          <div>
            <SplitText as="h2" className="font-serif text-[30px] font-medium leading-[1.06] text-[#2A1D10] md:text-[38px]">
              Experience {project.title} in person.
            </SplitText>
            <p className="mt-1 text-[14.5px] text-[#2A1D10]/85">
              All six projects live together on one connected land.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <MagneticButton href="/our-work" variant="ivory" showArrow={false} className="px-5 py-2.5 text-[14px]">
              All six worlds
            </MagneticButton>
            <MagneticButton
              href={`/visit?type=experience&topic=${encodeURIComponent(project.title)}#enquire`}
              variant="forest"
              event="Visit"
              trackLabel={`Project Detail Visit ${project.title}`}
              className="px-5 py-2.5 text-[14px]"
            >
              Plan a visit
            </MagneticButton>
          </div>
        </div>
      </TornSection>
    </div>
  );
}
