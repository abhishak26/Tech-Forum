import Link from "next/link";
import { SectionHeading, StoryPanel } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 rounded-[2.25rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_1px_0_var(--border)] sm:p-10">
      <SectionHeading
        eyebrow="404"
        title="This page does not exist yet"
        description="The platform is still being built out, so this route has not been connected to content yet."
      />
      <StoryPanel title="Useful next steps">
        <p>Browse tutorials to start with structured learning content.</p>
        <p>Use search to find a topic or problem more quickly.</p>
        <p>Return to the home page to explore the main product areas.</p>
      </StoryPanel>
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white">
          Go home
        </Link>
        <Link href="/search" className="rounded-full border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--foreground)]">
          Search the site
        </Link>
      </div>
    </div>
  );
}
