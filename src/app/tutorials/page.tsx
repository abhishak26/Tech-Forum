import Link from "next/link";
import { Callout, ContentCard, SectionHeading } from "@/components/ui";
import { getTutorials } from "@/lib/site-data";

export default async function TutorialsPage() {
  const tutorials = await getTutorials();

  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)] lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">Tutorials</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">Structured guides that teach, not just explain.</h1>
          <p className="max-w-2xl text-base leading-8 text-[var(--muted)]">
            Tutorials are built with introductions, prerequisites, steps, warnings, tips, FAQs, and related content so each article becomes a reusable reference.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/search?q=install%20ubuntu" className="rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white">
              Start with Ubuntu
            </Link>
            <Link href="/search?q=git%20basics" className="rounded-full border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--foreground)]">
              Learn Git first
            </Link>
          </div>
        </div>
        <Callout
          title="Tutorial design rules"
          points={[
            "Each tutorial should have a clear learning goal.",
            "Warnings and tips should reduce mistakes, not pad the page.",
            "Related tutorials should build a sensible learning path.",
          ]}
        />
      </section>

      <SectionHeading
        eyebrow="Featured tutorials"
        title="Seed content worth reading before signing up"
        description="The platform ships with editorially strong tutorials so the experience is immediately useful."
      />

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-2">
        {tutorials.map((item) => (
          <ContentCard key={item.slug} item={item} />
        ))}
      </div>
    </div>
  );
}
