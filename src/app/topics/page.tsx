import { SectionHeading, TopicCard, StoryPanel } from "@/components/ui";
import { getTopics } from "@/lib/site-data";

export default async function TopicsPage() {
  const topics = await getTopics();

  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)] lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">Topics</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">Topic hubs keep the platform organized and searchable.</h1>
          <p className="max-w-2xl text-base leading-8 text-[var(--muted)]">
            Each topic collects tutorials, questions, discussions, resources, and projects around a subject users already care about.
          </p>
        </div>
        <StoryPanel title="Topic hub behavior">
          <p>Use a hub like a mini landing page.</p>
          <p>Group all content types under one theme.</p>
          <p>Surface the best starting point for new readers first.</p>
        </StoryPanel>
      </section>

      <SectionHeading
        eyebrow="Knowledge centers"
        title="The navigation model around which the product is built"
        description="Topic hubs should be the primary way users move between content types and learning paths."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {topics.map((topic) => (
          <TopicCard key={topic.slug} topic={topic} />
        ))}
      </div>
    </div>
  );
}
