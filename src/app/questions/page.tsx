import { ContentCard, SectionHeading, StoryPanel } from "@/components/ui";
import { getQuestions } from "@/lib/site-data";

export default async function QuestionsPage() {
  const questions = await getQuestions();

  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)] lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">Questions</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">Answers should be useful, accepted, and easy to find.</h1>
          <p className="max-w-2xl text-base leading-8 text-[var(--muted)]">
            Questions are designed for resolution with voting, accepted answers, comments, and related threads that help users move quickly from problem to solution.
          </p>
        </div>
        <StoryPanel title="What makes a good question page">
          <p>Show the problem clearly.</p>
          <p>Keep the best answer easy to scan.</p>
          <p>Use related questions to prevent duplicates.</p>
        </StoryPanel>
      </section>

      <SectionHeading
        eyebrow="Active questions"
        title="High-signal threads from the start"
        description="The question system is optimized for clarity, moderation, and answer quality."
      />

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-2">
        {questions.map((item) => (
          <ContentCard key={item.slug} item={item} />
        ))}
      </div>
    </div>
  );
}
