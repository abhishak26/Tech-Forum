import { notFound } from "next/navigation";
import { DetailHero, DetailSidebar, DiscussionList, RelatedLinks, SectionHeading, StoryPanel } from "@/components/ui";
import { EngagementBar } from "@/components/interactive-panels";
import { getDiscussionBySlug, getDiscussions } from "@/lib/site-data";

export async function generateStaticParams() {
  const discussions = await getDiscussions();
  return discussions.map((item) => ({ slug: item.slug }));
}

export default async function DiscussionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const discussion = await getDiscussionBySlug(slug);

  if (!discussion) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <DetailHero badge={discussion.badge} title={discussion.title} summary={discussion.summary} meta={discussion.meta} stats={discussion.stats} />
      <EngagementBar title="React to the discussion, save it, or share it before reading the thread." />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <SectionHeading eyebrow="Conversation" title="What people are debating" description="Discussions work best when the question has no single correct answer." />
            <StoryPanel title="Conversation summary">
              <p>{discussion.summary}</p>
            </StoryPanel>
          </section>

          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <SectionHeading eyebrow="Replies" title="Current thread" description="Replies should be easy to scan, with the main perspectives visible at a glance." />
            <div className="mt-6">
              <DiscussionList items={discussion.posts} />
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <DetailSidebar
            title="Discussion metadata"
            items={[
              { label: "Participants", detail: discussion.participants },
              { label: "Replies", detail: discussion.meta[0] },
              { label: "Topic", detail: discussion.topic },
            ]}
          />
          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <SectionHeading eyebrow="Related" title="Other conversations" description="Community pages should guide people toward adjacent discussions without fragmenting the topic." />
            <div className="mt-6">
              <RelatedLinks basePath="/discussions" items={discussion.related} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
