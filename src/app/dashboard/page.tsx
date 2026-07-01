import { DetailSidebar, SectionHeading, StoryPanel, Timeline } from "@/components/ui";
import { notifications, roadmap, trustLevels, getTutorials, getQuestions, getDiscussions } from "@/lib/site-data";

export default async function DashboardPage() {
  const [tutorials, questions, discussions] = await Promise.all([getTutorials(), getQuestions(), getDiscussions()]);

  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)] lg:grid-cols-[1.05fr_0.95fr] lg:p-8">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">Dashboard</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">A control center for your contributions, drafts, and notifications.</h1>
          <p className="max-w-2xl text-base leading-8 text-[var(--muted)]">
            The dashboard should give members a quick view of what they are building, what needs attention, and what the community is doing around them.
          </p>
        </div>
        <DetailSidebar
          title="Your current state"
          items={[
            { label: "Drafts", detail: `${Math.min(tutorials.length, 3)} tutorial drafts in progress.` },
            { label: "Saved items", detail: `${Math.min(tutorials.length + questions.length, 31)} tutorials, questions, and resources.` },
            { label: "Followed topics", detail: "Linux, DevOps, Networking, and Programming." },
          ]}
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="space-y-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)]">
          <SectionHeading
            eyebrow="Activity"
            title="Recent notifications"
            description="Show only useful signals so users return because something meaningful changed."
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
        </div>

        <div className="space-y-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)]">
          <SectionHeading
            eyebrow="Growth path"
            title="What the platform wants from each user"
            description="Members grow from readers to participants to contributors with visible trust signals."
          />
          <Timeline
            items={trustLevels.map((item) => ({ title: item.label, detail: item.detail }))}
          />
          <StoryPanel title="Build states worth showing">
            <p>Draft saved</p>
            <p>Question resolved</p>
            <p>Resource shared</p>
            <p>Tutorial featured</p>
          </StoryPanel>
        </div>
      </div>

      <section className="rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)]">
        <SectionHeading
          eyebrow="Roadmap"
          title="Build order still visible to contributors"
          description="The roadmap should remain readable inside the product so contributors understand what matters next."
        />
        <div className="mt-6">
          <Timeline items={roadmap.map((step) => ({ title: step.phase, detail: step.description }))} />
        </div>
      </section>
    </div>
  );
}
