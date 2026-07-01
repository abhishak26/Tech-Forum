import Link from "next/link";
import type { ReactNode } from "react";
import type {
  ContentSummary,
  DiscussionDetail,
  ProjectDetail,
  QuestionDetail,
  ResourceDetail,
  TopicItem,
} from "@/lib/site-data";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  href?: string;
  cta?: string;
}

export function SectionHeading({ eyebrow, title, description, href, cta }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">{eyebrow}</p>
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">{title}</h2>
        <p className="max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">{description}</p>
      </div>
      {href && cta ? (
        <Link
          href={href}
          className="inline-flex w-fit items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          {cta}
        </Link>
      ) : null}
    </div>
  );
}

export function Badge({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "accent" | "success" | "warning" }) {
  const styles =
    tone === "accent"
      ? "border-[var(--accent-soft)] bg-[var(--accent-bg)] text-[var(--accent)]"
      : tone === "success"
        ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
        : tone === "warning"
          ? "border-amber-500/20 bg-amber-500/10 text-amber-800 dark:text-amber-200"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]";

  return <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${styles}`}>{children}</span>;
}

export function MetricCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_1px_0_var(--border)]">
      <p className="text-sm text-[var(--muted)]">{label}</p>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)]">{value}</p>
      <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{detail}</p>
    </div>
  );
}

export function TopicCard({ topic, href = "/topics" }: { topic: TopicItem; href?: string }) {
  return (
    <Link
      href={`${href}/${topic.slug}`}
      className="group flex h-full flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-soft)] hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">{topic.name}</h3>
          <Badge tone="accent">{topic.count}</Badge>
        </div>
        <p className="text-sm leading-6 text-[var(--muted)]">{topic.description}</p>
      </div>
      <p className="mt-6 text-sm leading-6 text-[var(--foreground)]/90">{topic.highlighted}</p>
    </Link>
  );
}

export function ContentCard({ item }: { item: ContentSummary }) {
  return (
    <Link
      href={item.href}
      className="group flex h-full flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-soft)] hover:shadow-[0_24px_60px_rgba(15,23,42,0.09)]"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="accent">{item.badge}</Badge>
        <Badge>{item.topic}</Badge>
      </div>
      <h3 className="mt-4 text-xl font-semibold tracking-tight text-[var(--foreground)] transition group-hover:text-[var(--accent)]">{item.title}</h3>
      <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2 text-xs text-[var(--muted)]">
        {item.meta.map((entry) => (
          <span key={entry} className="rounded-full border border-[var(--border)] px-3 py-1">
            {entry}
          </span>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[var(--border)] pt-4">
        {item.stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[var(--muted)]">{stat.label}</p>
            <p className="mt-2 text-sm font-semibold text-[var(--foreground)]">{stat.value}</p>
          </div>
        ))}
      </div>
    </Link>
  );
}

export function StoryPanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)]">
      <h3 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">{title}</h3>
      <div className="mt-4 space-y-4 text-sm leading-7 text-[var(--muted)]">{children}</div>
    </section>
  );
}

export function Callout({ title, points }: { title: string; points: string[] }) {
  return (
    <div className="rounded-[2rem] border border-[var(--accent-soft)] bg-[var(--accent-bg)] p-6">
      <h3 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--foreground)]/90">
        {points.map((point) => (
          <li key={point} className="flex gap-3">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DetailHero({
  badge,
  title,
  summary,
  meta,
  stats,
}: {
  badge: string;
  title: string;
  summary: string;
  meta: string[];
  stats: Array<{ label: string; value: string }>;
}) {
  return (
    <section className="rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)] sm:p-8">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="accent">{badge}</Badge>
        {meta.map((entry) => (
          <Badge key={entry}>{entry}</Badge>
        ))}
      </div>
      <h1 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--muted)] sm:text-lg">{summary}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-[var(--border)] bg-[var(--canvas)] p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">{stat.label}</p>
            <p className="mt-3 text-lg font-semibold text-[var(--foreground)]">{stat.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function DetailSidebar({
  title,
  items,
}: {
  title: string;
  items: Array<{ label: string; detail: string }>;
}) {
  return (
    <aside className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
      <h3 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">{title}</h3>
      <div className="mt-4 space-y-4">
        {items.map((item) => (
          <div key={item.label} className="rounded-2xl border border-[var(--border)] bg-[var(--canvas)] p-4">
            <p className="text-xs uppercase tracking-[0.26em] text-[var(--muted)]">{item.label}</p>
            <p className="mt-2 text-sm leading-6 text-[var(--foreground)]">{item.detail}</p>
          </div>
        ))}
      </div>
    </aside>
  );
}

export function Timeline({ items }: { items: Array<{ title: string; detail: string }> }) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={item.title} className="flex gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-bg)] text-sm font-semibold text-[var(--accent)]">
            {index + 1}
          </div>
          <div>
            <h4 className="font-semibold text-[var(--foreground)]">{item.title}</h4>
            <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{item.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function GuideList({ items }: { items: string[] }) {
  return (
    <ol className="space-y-3">
      {items.map((item, index) => (
        <li key={item} className="flex gap-3 rounded-2xl border border-[var(--border)] bg-[var(--canvas)] p-4 text-sm leading-7 text-[var(--foreground)]/90">
          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-bg)] text-xs font-semibold text-[var(--accent)]">
            {index + 1}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

export function QnaList({ items }: { items: QuestionDetail["answers"] }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <article key={item.author} className={`rounded-2xl border p-5 ${item.accepted ? "border-emerald-500/30 bg-emerald-500/10" : "border-[var(--border)] bg-[var(--surface)]"}`}>
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-[var(--foreground)]">{item.author}</h4>
            {item.accepted ? <Badge tone="success">Accepted</Badge> : null}
          </div>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.body}</p>
        </article>
      ))}
    </div>
  );
}

export function DiscussionList({ items }: { items: DiscussionDetail["posts"] }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <article key={item.author} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h4 className="font-semibold text-[var(--foreground)]">{item.author}</h4>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.body}</p>
        </article>
      ))}
    </div>
  );
}

export function RelatedLinks({ items, basePath }: { items: string[]; basePath: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Link
          key={item}
          href={`${basePath}/${item}`}
          className="rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--foreground)] transition hover:border-[var(--accent-soft)] hover:text-[var(--accent)]"
        >
          {item.replaceAll("-", " ")}
        </Link>
      ))}
    </div>
  );
}

export function ResourceBlock({ resource }: { resource: ResourceDetail }) {
  return (
    <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="accent">{resource.badge}</Badge>
        <Badge>{resource.format}</Badge>
        <Badge>{resource.fileSize}</Badge>
      </div>
      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{resource.title}</h3>
      <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{resource.summary}</p>
      <div className="mt-5 space-y-2 text-sm leading-7 text-[var(--foreground)]/90">
        {resource.previewPoints.map((point) => (
          <div key={point} className="flex gap-3">
            <span className="mt-2 h-2 w-2 rounded-full bg-[var(--accent)]" />
            <span>{point}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectBlock({ project }: { project: ProjectDetail }) {
  return (
    <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="accent">{project.badge}</Badge>
        {project.stack.slice(0, 4).map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>
      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--foreground)]">{project.title}</h3>
      <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{project.summary}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <StoryPanel title="Highlights">
          <ul className="space-y-2">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </StoryPanel>
        <StoryPanel title="Lessons">
          <ul className="space-y-2">
            {project.lessons.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </StoryPanel>
      </div>
    </div>
  );
}
