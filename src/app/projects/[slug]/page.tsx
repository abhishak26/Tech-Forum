import { notFound } from "next/navigation";
import { DetailHero, DetailSidebar, ProjectBlock, RelatedLinks, SectionHeading, StoryPanel } from "@/components/ui";
import { getProjectBySlug, getProjects } from "@/lib/site-data";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((item) => ({ slug: item.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <DetailHero badge={project.badge} title={project.title} summary={project.summary} meta={project.meta} stats={project.stats} />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <SectionHeading eyebrow="Showcase" title="What makes the project valuable" description="A strong showcase should teach readers how the project was built and why it matters." />
            <div className="mt-6">
              <ProjectBlock project={project} />
            </div>
          </section>

          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <SectionHeading eyebrow="Context" title="Why this project matters" description="Projects become more useful when they connect to real problems and reusable patterns." />
            <StoryPanel title="Learning value">
              <p>Real projects show how tutorials transfer into actual work.</p>
              <p>They also give the community a concrete thing to critique and improve.</p>
            </StoryPanel>
          </section>
        </div>

        <div className="space-y-6">
          <DetailSidebar
            title="Project metadata"
            items={[
              { label: "Topic", detail: project.topic },
              { label: "Stack", detail: project.stack.slice(0, 3).join(", ") },
              { label: "Signal", detail: project.stats[0].value },
            ]}
          />
          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <SectionHeading eyebrow="Related" title="Associated resources" description="Project pages should connect back to the templates and tutorials that helped create them." />
            <div className="mt-6">
              <RelatedLinks basePath="/projects" items={project.related} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
