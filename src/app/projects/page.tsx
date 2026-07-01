import { ProjectBlock, SectionHeading, StoryPanel } from "@/components/ui";
import { getProjects } from "@/lib/site-data";

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)] lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">Projects</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">Project showcases prove the knowledge turns into real work.</h1>
          <p className="max-w-2xl text-base leading-8 text-[var(--muted)]">
            The project section gives people a place to share demos, open source work, portfolio pieces, and experiments that can be discussed and improved.
          </p>
        </div>
        <StoryPanel title="What a good project page shows">
          <p>Clear stack information.</p>
          <p>Visible outcomes and lessons learned.</p>
          <p>Connections back to the tutorials and resources that helped build it.</p>
        </StoryPanel>
      </section>

      <SectionHeading
        eyebrow="Showcase area"
        title="Projects with enough context to be learned from"
        description="A showcase should help visitors understand the build, not just admire screenshots."
      />

      <div className="grid gap-4 xl:grid-cols-2">
        {projects.map((item) => (
          <ProjectBlock key={item.slug} project={item} />
        ))}
      </div>
    </div>
  );
}
