import { ResourceBlock, SectionHeading, StoryPanel } from "@/components/ui";
import { getResources } from "@/lib/site-data";

export default async function ResourcesPage() {
  const resources = await getResources();

  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)] lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">Resources</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">Cheat sheets, templates, and files people actually reuse.</h1>
          <p className="max-w-2xl text-base leading-8 text-[var(--muted)]">
            Resources should feel practical and trustworthy, with clear file details, previews, and direct ties to the relevant tutorials or questions.
          </p>
        </div>
        <StoryPanel title="Resource standards">
          <p>Use clear file metadata.</p>
          <p>Preview the most important sections before download.</p>
          <p>Link each file to the learning content that explains it.</p>
        </StoryPanel>
      </section>

      <SectionHeading
        eyebrow="Reusable assets"
        title="Practical files that extend the knowledge platform"
        description="Resources help users keep working after they finish reading a tutorial."
      />

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {resources.map((item) => (
          <ResourceBlock key={item.slug} resource={item} />
        ))}
      </div>
    </div>
  );
}
