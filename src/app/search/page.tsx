import Link from "next/link";
import { ContentCard, SectionHeading, StoryPanel } from "@/components/ui";
import { featuredSearchTerms, getSearchContent } from "@/lib/site-data";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  const results = await getSearchContent(query);
  const totalResults =
    results.tutorials.length + results.questions.length + results.discussions.length + results.resources.length + results.projects.length;

  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)] lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">Search</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">Find tutorials, answers, discussions, resources, and projects fast.</h1>
          <p className="max-w-2xl text-base leading-8 text-[var(--muted)]">
            Search should feel like a first-class feature. It connects content types, supports discovery, and helps users move from problem to solution.
          </p>
          <div className="rounded-full border border-[var(--border)] bg-[var(--canvas)] px-4 py-3 text-sm text-[var(--muted)]">
            Current search term: <span className="font-semibold text-[var(--foreground)]">{query || "none"}</span>
          </div>
        </div>
        <StoryPanel title="Search design goals">
          <p>Simple query input and clear filter states.</p>
          <p>Results grouped by content type.</p>
          <p>Related queries and topic hubs available as next steps.</p>
        </StoryPanel>
      </section>

      {!query ? (
        <section className="space-y-4 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
          <SectionHeading
            eyebrow="Popular searches"
            title="Try a common technical query"
            description="These examples mirror the kinds of searches people are likely to make on day one."
          />
          <div className="flex flex-wrap gap-2">
            {featuredSearchTerms.map((term) => (
              <Link key={term} href={`/search?q=${encodeURIComponent(term)}`} className="rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--foreground)] transition hover:border-[var(--accent-soft)] hover:text-[var(--accent)]">
                {term}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="space-y-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)]">
        <SectionHeading
          eyebrow="Results"
          title={`${totalResults} matching items`}
          description="Results stay grouped by content type so users can move directly to the format they need."
        />
        {results.tutorials.length ? (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-[var(--foreground)]">Tutorials</h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {results.tutorials.map((item) => <ContentCard key={item.slug} item={item} />)}
            </div>
          </div>
        ) : null}
        {results.questions.length ? (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-[var(--foreground)]">Questions</h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {results.questions.map((item) => <ContentCard key={item.slug} item={item} />)}
            </div>
          </div>
        ) : null}
        {results.discussions.length ? (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-[var(--foreground)]">Discussions</h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {results.discussions.map((item) => <ContentCard key={item.slug} item={item} />)}
            </div>
          </div>
        ) : null}
        {results.resources.length ? (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-[var(--foreground)]">Resources</h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {results.resources.map((item) => <ContentCard key={item.slug} item={item} />)}
            </div>
          </div>
        ) : null}
        {results.projects.length ? (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-[var(--foreground)]">Projects</h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {results.projects.map((item) => <ContentCard key={item.slug} item={item} />)}
            </div>
          </div>
        ) : null}
        {totalResults === 0 ? (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--canvas)] p-6">
            <p className="text-sm font-semibold text-[var(--foreground)]">No matches yet</p>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">Try a broader search term or browse one of the topic hubs instead.</p>
          </div>
        ) : null}
      </section>
    </div>
  );
}
