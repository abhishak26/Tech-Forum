import { notFound } from "next/navigation";
import {
  Callout,
  DetailHero,
  DetailSidebar,
  GuideList,
  RelatedLinks,
  SectionHeading,
  StoryPanel,
} from "@/components/ui";
import { EngagementBar, FaqAccordion } from "@/components/interactive-panels";
import { getTutorialBySlug, getTutorials } from "@/lib/site-data";

export async function generateStaticParams() {
  const tutorials = await getTutorials();
  return tutorials.map((item) => ({ slug: item.slug }));
}

export default async function TutorialPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tutorial = await getTutorialBySlug(slug);

  if (!tutorial) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <DetailHero badge={tutorial.badge} title={tutorial.title} summary={tutorial.summary} meta={tutorial.meta} stats={tutorial.stats} />
      <EngagementBar title="Save this tutorial, clap for it, or share it with someone learning the same topic." />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <SectionHeading eyebrow="Overview" title="What this tutorial covers" description={tutorial.heroNote} />
            <div className="mt-6 space-y-4">
              {tutorial.sections.map((section) => (
                <StoryPanel key={section.title} title={section.title}>
                  <p>{section.body}</p>
                </StoryPanel>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <SectionHeading eyebrow="Steps" title="How to complete the task safely" description="The order matters because the tutorial is designed for real-world reliability." />
            <div className="mt-6">
              <GuideList items={tutorial.steps} />
            </div>
          </section>

          <div className="grid gap-6 lg:grid-cols-2">
            <Callout title="Warnings" points={tutorial.warnings} />
            <Callout title="Tips" points={tutorial.tips} />
          </div>

          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <SectionHeading eyebrow="FAQ" title="Common follow-up questions" description="Short answers keep the page practical for readers scanning for confirmation." />
            <div className="mt-6 space-y-4">
              <FaqAccordion items={tutorial.faq} />
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <DetailSidebar
            title="Tutorial metadata"
            items={[
              { label: "Topic", detail: tutorial.topic },
              { label: "Reading time", detail: tutorial.meta[0] },
              { label: "Audience", detail: tutorial.meta[1] },
            ]}
          />
          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <SectionHeading eyebrow="Related" title="Move to the next step" description="A tutorial should connect readers to the next useful page in the learning path." />
            <div className="mt-6">
              <RelatedLinks basePath="/tutorials" items={tutorial.related} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
