import Link from "next/link";
import {
  Callout,
  ContentCard,
  DetailSidebar,
  MetricCard,
  SectionHeading,
  StoryPanel,
  Timeline,
  TopicCard,
} from "@/components/ui";
import { ContentHubSwitcher } from "@/components/interactive-panels";
import {
  featuredSearchTerms,
  notifications,
  platformStats,
  roadmap,
  trustLevels,
  getDiscussions,
  getProjects,
  getQuestions,
  getResources,
  getTopics,
  getTutorials,
} from "@/lib/site-data";

export default async function Home() {
  const [tutorialList, questionList, discussionList, resourceList, projectList, topicList] = await Promise.all([
    getTutorials(),
    getQuestions(),
    getDiscussions(),
    getResources(),
    getProjects(),
    getTopics(),
  ]);

  return (
    <div className="space-y-12">
      <section className="grid gap-8 rounded-[2.5rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)] lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-[var(--accent-soft)] bg-[var(--accent-bg)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
              Tutorial-first knowledge platform
            </span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--canvas)] px-3 py-1 text-xs text-[var(--muted)]">
              Modern, minimal, scalable
            </span>
          </div>
          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-6xl">
              Learn technical topics, ask better questions, and build a community around durable knowledge.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
              Tech Forum combines editorial tutorials, community Q&amp;A, open discussions, resource sharing, and project showcases into one coherent platform.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/tutorials" className="rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_36px_rgba(14,165,233,0.25)] transition hover:brightness-105">
              Explore tutorials
            </Link>
            <Link href="/questions" className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent-soft)] hover:text-[var(--accent)]">
              Ask a question
            </Link>
            <Link href="/search" className="rounded-full border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent-soft)] hover:text-[var(--accent)]">
              Search the library
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 text-sm text-[var(--muted)]">
            {featuredSearchTerms.map((term) => (
              <Link key={term} href={`/search?q=${encodeURIComponent(term)}`} className="rounded-full border border-[var(--border)] px-4 py-2 transition hover:border-[var(--accent-soft)] hover:text-[var(--accent)]">
                {term}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <StoryPanel title="Why this product feels different">
            <p>Tutorials are editorially structured from the start, so the platform has useful content before the community reaches scale.</p>
            <p>Questions, discussions, resources, and projects all live in one connected knowledge model instead of separate silos.</p>
          </StoryPanel>
          <DetailSidebar
            title="Launch priorities"
            items={[
              { label: "First focus", detail: "Readable tutorial pages with strong SEO and linked learning paths." },
              { label: "Second focus", detail: "High-signal Q&amp;A and discussions that grow the knowledge graph." },
              { label: "Third focus", detail: "Moderation, trust, and searchable relationships between content." },
            ]}
          />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {platformStats.map((item) => (
          <MetricCard key={item.label} label={item.label} value={item.value} detail={item.detail} />
        ))}
      </section>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Seed content"
          title="Featured tutorials ready from day one"
          description="The platform starts with polished, structured tutorials so visitors always find something valuable even before community traffic grows."
          href="/tutorials"
          cta="View all tutorials"
        />
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
          {tutorialList.slice(0, 4).map((item) => (
            <ContentCard key={item.slug} item={item} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)]">
          <SectionHeading
            eyebrow="Community questions"
            title="Keep problem solving high-signal"
            description="Questions are built for resolution, not noise. Accepted answers, voting, and related content guide users to the best path quickly."
            href="/questions"
            cta="Browse questions"
          />
          <div className="grid gap-4">
            {questionList.slice(0, 3).map((item) => (
              <ContentCard key={item.slug} item={item} />
            ))}
          </div>
        </div>

        <div className="space-y-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)]">
          <SectionHeading
            eyebrow="Platform trust"
            title="Moderation and role clarity"
            description="The product separates content contribution from governance so growth does not lower quality."
          />
          <Timeline
            items={trustLevels.map((item) => ({
              title: item.label,
              detail: item.detail,
            }))}
          />
          <Callout
            title="What the platform optimizes for"
            points={[
              "Structured knowledge over low-signal chatter",
              "Editorial content over empty community pages",
              "Searchability, readability, and mobile-first clarity",
            ]}
          />
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="The other formats"
          title="Discussions, resources, and project showcases"
          description="The platform is broader than Q&amp;A. It also supports open discussion, practical files, and real work demos."
          href="/discussions"
          cta="View community spaces"
        />
        <ContentHubSwitcher discussions={discussionList.slice(0, 2)} resources={resourceList.slice(0, 2)} projects={projectList.slice(0, 2)} />
      </section>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Topic hubs"
          title="Organized around the topics people actually search for"
          description="Each topic acts like a mini knowledge center with tutorials, questions, discussions, resources, and projects linked together."
          href="/topics"
          cta="Browse topics"
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {topicList.map((topic) => (
            <TopicCard key={topic.slug} topic={topic} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)]">
          <SectionHeading
            eyebrow="Roadmap"
            title="Built in phases, not all at once"
            description="The roadmap follows the product logic: foundation, community, trust, then scale."
          />
          <Timeline
            items={roadmap.map((step) => ({
              title: `${step.phase}: ${step.title}`,
              detail: step.description,
            }))}
          />
        </div>

        <div className="space-y-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)]">
          <SectionHeading
            eyebrow="Notifications"
            title="Give users useful signals without noise"
            description="The notification system surfaces replies, moderation notes, and content highlights that bring people back with purpose."
          />
          <div className="space-y-4">
            {notifications.map((item) => (
              <div key={item.title} className="rounded-2xl border border-[var(--border)] bg-[var(--canvas)] p-4">
                <p className="text-sm font-semibold text-[var(--foreground)]">{item.title}</p>
                <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{item.detail}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.24em] text-[var(--muted)]">{item.time}</p>
              </div>
            ))}
          </div>
          <StoryPanel title="The product in one sentence">
            <p>A curated technical knowledge platform that blends tutorial-quality editorial content with community problem solving and practical sharing.</p>
          </StoryPanel>
        </div>
      </section>
    </div>
  );
}

