import { notFound } from "next/navigation";
import { DetailHero, DetailSidebar, QnaList, RelatedLinks, SectionHeading, StoryPanel } from "@/components/ui";
import { EngagementBar } from "@/components/interactive-panels";
import { getQuestionBySlug, getQuestions } from "@/lib/site-data";

export async function generateStaticParams() {
  const questions = await getQuestions();
  return questions.map((item) => ({ slug: item.slug }));
}

export default async function QuestionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const question = await getQuestionBySlug(slug);

  if (!question) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <DetailHero badge={question.badge} title={question.title} summary={question.summary} meta={question.meta} stats={question.stats} />
      <EngagementBar title="Vote, save, or share this question while you read the answers." />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <SectionHeading eyebrow="Problem" title="What the member asked" description="Questions should be specific enough to solve and broad enough to help the next reader." />
            <StoryPanel title="Original intent">
              <p>{question.summary}</p>
            </StoryPanel>
          </section>

          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <SectionHeading eyebrow="Answers" title="Best path to resolution" description={`The accepted answer summarizes the solution: ${question.acceptedAnswer}`} />
            <div className="mt-6">
              <QnaList items={question.answers} />
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <DetailSidebar
            title="Question metadata"
            items={[
              { label: "Votes", detail: question.votes },
              { label: "Accepted answer", detail: question.acceptedAnswer },
              { label: "Topic", detail: question.topic },
            ]}
          />
          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
            <SectionHeading eyebrow="Related" title="Nearby questions" description="Related threads help reduce duplicates and guide readers to the canonical answer." />
            <div className="mt-6">
              <RelatedLinks basePath="/questions" items={question.related} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
