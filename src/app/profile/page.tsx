import { ContentCard, DetailSidebar, SectionHeading, StoryPanel } from "@/components/ui";
import { getDiscussions, getProjects, getQuestions, getResources, getTutorials } from "@/lib/site-data";

export default async function ProfilePage() {
  const [tutorials, questions, discussions, resources, projects] = await Promise.all([
    getTutorials(),
    getQuestions(),
    getDiscussions(),
    getResources(),
    getProjects(),
  ]);

  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)] lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">Profile</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">Profiles should show expertise, activity, and trust at a glance.</h1>
          <p className="max-w-2xl text-base leading-8 text-[var(--muted)]">
            A profile is not just a bio. It is a public record of contributions, topics, and the kind of knowledge someone brings to the platform.
          </p>
        </div>
        <DetailSidebar
          title="Public identity"
          items={[
            { label: "Display name", detail: "Technical writer and systems learner" },
            { label: "Expertise", detail: "Linux, boot repair, networking, and technical writing" },
            { label: "Reputation", detail: "Trusted author with moderation-safe contributions" },
          ]}
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="space-y-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)]">
          <SectionHeading
            eyebrow="Contributions"
            title="Work across every content type"
            description="Show tutorials, answers, discussions, resources, and projects in one profile so people can judge credibility quickly."
          />
          <div className="grid gap-4">
            {tutorials.slice(0, 2).map((item) => <ContentCard key={item.slug} item={item} />)}
            {questions.slice(0, 1).map((item) => <ContentCard key={item.slug} item={item} />)}
            {discussions.slice(0, 1).map((item) => <ContentCard key={item.slug} item={item} />)}
          </div>
        </div>

        <div className="space-y-6">
          <StoryPanel title="Profile sections">
            <p>Bio and links</p>
            <p>Expertise and topic focus</p>
            <p>Published tutorials and answered questions</p>
            <p>Saved and followed content if the user chooses to show it</p>
          </StoryPanel>
          <SectionHeading
            eyebrow="More history"
            title="Recent resources and projects"
            description="Profile pages should also show practical files and real project work, not just posts."
          />
          <div className="space-y-4">
            {resources.slice(0, 1).map((item) => <ContentCard key={item.slug} item={item} />)}
            {projects.slice(0, 1).map((item) => <ContentCard key={item.slug} item={item} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
