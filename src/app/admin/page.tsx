import { DetailSidebar, SectionHeading, Timeline } from "@/components/ui";

const moderationQueue = [
  { title: "Reported tutorial", detail: "Grammar cleanup and duplicate reference review." },
  { title: "Possible duplicate question", detail: "Merge request into the canonical GRUB recovery thread." },
  { title: "Resource review", detail: "Verify file metadata and download safety." },
];

const adminAreas = [
  { label: "Users", detail: "Review roles, bans, escalations, and trust changes." },
  { label: "Content", detail: "Manage topics, featured posts, and quality decisions." },
  { label: "Analytics", detail: "Track views, searches, engagement, and moderation load." },
  { label: "Audit", detail: "Preserve a traceable history of every governance action." },
];

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)] lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">Admin</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">Administration should be auditable, calm, and hard to misuse.</h1>
          <p className="max-w-2xl text-base leading-8 text-[var(--muted)]">
            The admin area is where categories, roles, moderation, analytics, and policy decisions live. It needs traceability more than flash.
          </p>
        </div>
        <DetailSidebar title="Governance responsibilities" items={adminAreas} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)]">
          <SectionHeading
            eyebrow="Moderation queue"
            title="What needs attention now"
            description="Admin users and moderators should be able to triage the most important issues without hunting through noise."
          />
          <div className="mt-6 space-y-4">
            {moderationQueue.map((item) => (
              <div key={item.title} className="rounded-2xl border border-[var(--border)] bg-[var(--canvas)] p-4">
                <p className="text-sm font-semibold text-[var(--foreground)]">{item.title}</p>
                <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)]">
          <SectionHeading
            eyebrow="Operational logic"
            title="What the admin panel protects"
            description="The panel is a safety mechanism for the community, not a place for arbitrary power."
          />
          <Timeline
            items={[
              { title: "Manage categories", detail: "Keep the topic tree aligned with user demand and content quality." },
              { title: "Resolve reports", detail: "Close abuse cases and preserve audit trails." },
              { title: "Feature content", detail: "Highlight the best tutorials and discussions." },
              { title: "Review analytics", detail: "Watch growth, search performance, and retention." },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
