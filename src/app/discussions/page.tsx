import { ContentCard, SectionHeading, StoryPanel } from "@/components/ui";
import { getDiscussions } from "@/lib/site-data";

export default async function DiscussionsPage() {
  const discussions = await getDiscussions();

  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)] lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">Discussions</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">Conversation is where perspective and judgment improve.</h1>
          <p className="max-w-2xl text-base leading-8 text-[var(--muted)]">
            Discussions are for open-ended topics with no single correct answer. They are useful for comparing tools, debating practices, and learning from diverse experience.
          </p>
        </div>
        <StoryPanel title="Discussion rules">
          <p>Use open questions and practical evidence.</p>
          <p>Encourage constructive disagreement.</p>
          <p>Link the conversation back to learning resources where possible.</p>
        </StoryPanel>
      </section>

      <SectionHeading
        eyebrow="Community conversation"
        title="Open-ended threads with structure"
        description="The format supports richer debate without collapsing into noise."
      />

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {discussions.map((item) => (
          <ContentCard key={item.slug} item={item} />
        ))}
      </div>
    </div>
  );
}
