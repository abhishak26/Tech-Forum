import { notFound } from "next/navigation";
import { DetailHero, DetailSidebar, RelatedLinks, ResourceBlock, SectionHeading, StoryPanel } from "@/components/ui";
import { getResourceBySlug, getResources } from "@/lib/site-data";

export async function generateStaticParams() {
  const resources = await getResources();
  return resources.map((item) => ({ slug: item.slug }));
}

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = await getResourceBySlug(slug);

  if (!resource) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <DetailHero badge={resource.badge} title={resource.title} summary={resource.summary} meta={resource.meta} stats={resource.stats} />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <SectionHeading eyebrow="Preview" title="What is inside the file" description="People should know what they are downloading before they click." />
            <div className="mt-6">
              <ResourceBlock resource={resource} />
            </div>
          </section>

          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <SectionHeading eyebrow="Use cases" title="How this resource supports learning" description="Resources work best when they reinforce a tutorial or answer." />
            <StoryPanel title="Practical notes">
              <p>This file is intentionally small and easy to reuse.</p>
              <p>Use it after the related tutorial or alongside a troubleshooting session.</p>
            </StoryPanel>
          </section>
        </div>

        <div className="space-y-6">
          <DetailSidebar
            title="File metadata"
            items={[
              { label: "Format", detail: resource.format },
              { label: "Downloads", detail: resource.downloads },
              { label: "Topic", detail: resource.topic },
            ]}
          />
          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <SectionHeading eyebrow="Related" title="Supporting content" description="Every resource should link back to the content that explains when to use it." />
            <div className="mt-6">
              <RelatedLinks basePath="/resources" items={resource.related} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
