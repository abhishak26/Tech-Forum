"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui";
import type {
  DiscussionDetail,
  ProjectDetail,
  QuestionDetail,
  ResourceDetail,
  TutorialDetail,
} from "@/lib/site-data";

type HubKind = "Discussions" | "Resources" | "Projects";

export function ContentHubSwitcher({
  discussions,
  resources,
  projects,
}: {
  discussions: DiscussionDetail[];
  resources: ResourceDetail[];
  projects: ProjectDetail[];
}) {
  const [activeTab, setActiveTab] = useState<HubKind>("Discussions");

  const activeContent = useMemo(() => {
    switch (activeTab) {
      case "Resources":
        return resources.map((item) => (
          <article key={item.slug} className="rounded-3xl border border-[var(--border)] bg-[var(--canvas)] p-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="accent">{item.badge}</Badge>
              <Badge>{item.format}</Badge>
            </div>
            <h4 className="mt-3 text-lg font-semibold tracking-tight text-[var(--foreground)]">{item.title}</h4>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{item.summary}</p>
          </article>
        ));
      case "Projects":
        return projects.map((item) => (
          <article key={item.slug} className="rounded-3xl border border-[var(--border)] bg-[var(--canvas)] p-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="accent">{item.badge}</Badge>
              {item.stack.slice(0, 2).map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
            <h4 className="mt-3 text-lg font-semibold tracking-tight text-[var(--foreground)]">{item.title}</h4>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{item.summary}</p>
          </article>
        ));
      case "Discussions":
      default:
        return discussions.map((item) => (
          <article key={item.slug} className="rounded-3xl border border-[var(--border)] bg-[var(--canvas)] p-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="accent">{item.badge}</Badge>
              <Badge>{item.topic}</Badge>
            </div>
            <h4 className="mt-3 text-lg font-semibold tracking-tight text-[var(--foreground)]">{item.title}</h4>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{item.summary}</p>
          </article>
        ));
    }
  }, [activeTab, discussions, projects, resources]);

  return (
    <div className="space-y-4 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">Interactive hub</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--foreground)]">Switch between community spaces</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["Discussions", "Resources", "Projects"] as HubKind[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${activeTab === tab ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] bg-[var(--canvas)] text-[var(--foreground)] hover:border-[var(--accent-soft)] hover:text-[var(--accent)]"}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm leading-7 text-[var(--muted)]">
        Click a tab to swap the visible content group. This is a small but real interaction that makes the page feel alive.
      </p>

      <div className="grid gap-4 xl:grid-cols-1">{activeContent.slice(0, 2)}</div>
    </div>
  );
}

export function EngagementBar({ title }: { title: string }) {
  const [claps, setClaps] = useState(1);
  const [saved, setSaved] = useState(false);
  const [shared, setShared] = useState(false);

  return (
    <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center gap-3">
        <Badge tone="accent">Interactive</Badge>
        <p className="text-sm font-semibold text-[var(--foreground)]">{title}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setClaps((current) => current + 1)}
          className="rounded-full border border-[var(--border)] bg-[var(--canvas)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--accent-soft)] hover:text-[var(--accent)]"
        >
          Clap {claps}
        </button>
        <button
          type="button"
          onClick={() => setSaved((current) => !current)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${saved ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] bg-[var(--canvas)] text-[var(--foreground)] hover:border-[var(--accent-soft)] hover:text-[var(--accent)]"}`}
        >
          {saved ? "Saved" : "Save"}
        </button>
        <button
          type="button"
          onClick={() => setShared(true)}
          className="rounded-full border border-[var(--border)] bg-[var(--canvas)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--accent-soft)] hover:text-[var(--accent)]"
        >
          Share
        </button>
      </div>
      <p className="mt-3 text-xs uppercase tracking-[0.24em] text-[var(--muted)]">
        {shared ? "Link copied to clipboard mock state" : "Buttons update local state to prove interaction"}
      </p>
    </div>
  );
}

export function FaqAccordion({ items }: { items: TutorialDetail["faq"] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div key={item.question} className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--canvas)]">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-sm font-semibold text-[var(--foreground)]">{item.question}</span>
              <span className="text-lg text-[var(--muted)]">{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen ? <div className="px-5 pb-5 text-sm leading-7 text-[var(--muted)]">{item.answer}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
