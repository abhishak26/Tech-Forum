import { notFound } from "next/navigation";
import { ContentCard, DetailHero, SectionHeading, TopicCard } from "@/components/ui";
import { getDiscussions, getProjects, getQuestions, getResources, getTopics, getTutorials } from "@/lib/site-data";

export async function generateStaticParams() {
  const topics = await getTopics();
  return topics.map((item) => ({ slug: item.slug }));
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topicList = await getTopics();
  const topic = topicList.find((item) => item.slug === slug);

  if (!topic) {
    notFound();
  }

  const topicName = topic.name;
  const [tutorials, questions, discussions, resources, projects] = await Promise.all([
    getTutorials(),
    getQuestions(),
    getDiscussions(),
    getResources(),
    getProjects(),
  ]);

  const relatedTutorials = tutorials.filter((item) => item.topic === topicName);
  const relatedQuestions = questions.filter((item) => item.topic === topicName || item.topic.includes(topicName));
  const relatedDiscussions = discussions.filter((item) => item.topic === topicName);
  const relatedResources = resources.filter((item) => item.topic === topicName);
  const relatedProjects = projects.filter((item) => item.topic === topicName);

  const relatedTopics = topicList.filter((item) => item.slug !== topic.slug).slice(0, 3);

  return (
    <div className="space-y-8">
      <DetailHero
        badge="Topic hub"
        title={topic.name}
        summary={topic.description}
        meta={[topic.count, "Hub page", "Knowledge center"]}
        stats={[{ label: "Highlighted", value: topic.highlighted }, { label: "Scope", value: "5 content types" }, { label: "Role", value: "Discovery and navigation" }]}
      />

      <section className="space-y-6 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
        <SectionHeading eyebrow="Starter path" title="The easiest way into this topic" description="A topic page should always point readers to the most useful starting point." />
        {relatedTutorials.length ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {relatedTutorials.slice(0, 2).map((item) => <ContentCard key={item.slug} item={item} />)}
          </div>
        ) : (
          <p className="text-sm text-[var(--muted)]">No tutorial content has been linked yet.</p>
        )}
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="space-y-4 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
          <SectionHeading eyebrow="Questions" title="High-signal problem solving" description="Users should be able to find answers already connected to the topic." />
          <div className="grid gap-4">
            {relatedQuestions.slice(0, 2).map((item) => <ContentCard key={item.slug} item={item} />)}
          </div>
        </section>
        <section className="space-y-4 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
          <SectionHeading eyebrow="Discussions" title="Open debate around the topic" description="Use discussions for comparisons, choices, and community context." />
          <div className="grid gap-4">
            {relatedDiscussions.slice(0, 2).map((item) => <ContentCard key={item.slug} item={item} />)}
          </div>
        </section>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="space-y-4 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
          <SectionHeading eyebrow="Resources" title="Useful files and templates" description="Supporting assets should be easy to discover from the topic page." />
          <div className="grid gap-4">
            {relatedResources.slice(0, 2).map((item) => <ContentCard key={item.slug} item={item} />)}
          </div>
        </section>
        <section className="space-y-4 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
          <SectionHeading eyebrow="Projects" title="Real work from the community" description="Projects reinforce the topic by showing how the learning applies in practice." />
          <div className="grid gap-4">
            {relatedProjects.slice(0, 2).map((item) => <ContentCard key={item.slug} item={item} />)}
          </div>
        </section>
      </div>

      <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
        <SectionHeading eyebrow="More hubs" title="Other topic centers worth exploring" description="Use these to continue browsing the knowledge graph." />
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {relatedTopics.map((item) => (
            <TopicCard key={item.slug} topic={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
