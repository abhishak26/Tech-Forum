import Link from "next/link";
import { primaryNavigation, secondaryNavigation, topics } from "@/lib/site-data";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--foreground)]">
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--canvas)]/95 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="group flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent)] text-sm font-semibold text-white shadow-[0_16px_30px_rgba(14,165,233,0.24)] transition group-hover:scale-[1.03]">
                TF
              </span>
              <div>
                <p className="text-sm font-semibold tracking-tight text-[var(--foreground)]">Tech Forum</p>
                <p className="text-xs text-[var(--muted)]">Tutorials, Q&amp;A, discussions, and resources</p>
              </div>
            </Link>
          </div>

          <nav className="flex flex-wrap items-center gap-2 text-sm">
            {primaryNavigation.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-full px-4 py-2 text-[var(--muted)] transition hover:bg-[var(--surface)] hover:text-[var(--foreground)]">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <form action="/search" className="hidden items-center lg:flex">
              <label className="sr-only" htmlFor="site-search">
                Search the platform
              </label>
              <input
                id="site-search"
                name="q"
                type="search"
                placeholder="Search tutorials, questions..."
                className="w-64 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] outline-none transition focus:border-[var(--accent-soft)]"
              />
            </form>
            <Link href="/search" className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--foreground)] transition hover:border-[var(--accent-soft)] hover:text-[var(--accent)]">
              Search
            </Link>
            <Link href="/questions" className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white shadow-[0_16px_36px_rgba(14,165,233,0.25)] transition hover:brightness-105">
              Ask a question
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">{children}</main>

      <footer className="border-t border-[var(--border)] bg-[var(--surface)]/70">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr] lg:px-8">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">Built for technical knowledge</p>
            <p className="max-w-xl text-sm leading-7 text-[var(--muted)]">
              A curated community platform that combines editorial tutorials, structured questions, deep discussions, practical resources, and real project showcases.
            </p>
            <div className="flex flex-wrap gap-2">
              {secondaryNavigation.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--foreground)] transition hover:border-[var(--accent-soft)] hover:text-[var(--accent)]">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-[var(--foreground)]">Core topics</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {topics.slice(0, 6).map((topic) => (
                <Link key={topic.slug} href={`/topics/${topic.slug}`} className="rounded-full border border-[var(--border)] bg-[var(--canvas)] px-3 py-1.5 text-xs text-[var(--muted)] transition hover:border-[var(--accent-soft)] hover:text-[var(--accent)]">
                  {topic.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold text-[var(--foreground)]">Launch shape</p>
            <p className="text-sm leading-7 text-[var(--muted)]">
              Tutorial-first, community-assisted, moderation-aware, and built to scale as the content library grows.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
