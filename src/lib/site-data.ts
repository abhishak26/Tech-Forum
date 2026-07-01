import { getDatabase } from "@/lib/mongodb";

export type ContentType = "tutorial" | "question" | "discussion" | "resource" | "project";

export interface SiteNavItem {
  label: string;
  href: string;
  description: string;
}

export interface StatItem {
  label: string;
  value: string;
  detail: string;
}

export interface TopicItem {
  slug: string;
  name: string;
  description: string;
  count: string;
  highlighted: string;
}

export interface ContentSummary {
  slug: string;
  href: string;
  type: ContentType;
  badge: string;
  title: string;
  summary: string;
  topic: string;
  meta: string[];
  stats: Array<{ label: string; value: string }>;
}

export interface TutorialDetail extends ContentSummary {
  heroNote: string;
  sections: Array<{ title: string; body: string }>;
  steps: string[];
  warnings: string[];
  tips: string[];
  faq: Array<{ question: string; answer: string }>;
  related: string[];
}

export interface QuestionDetail extends ContentSummary {
  votes: string;
  acceptedAnswer: string;
  answers: Array<{ author: string; body: string; accepted?: boolean }>;
  related: string[];
}

export interface DiscussionDetail extends ContentSummary {
  participants: string;
  posts: Array<{ author: string; body: string }>;
  related: string[];
}

export interface ResourceDetail extends ContentSummary {
  format: string;
  fileSize: string;
  downloads: string;
  previewPoints: string[];
  related: string[];
}

export interface ProjectDetail extends ContentSummary {
  stack: string[];
  highlights: string[];
  lessons: string[];
  related: string[];
}

export interface NotificationItem {
  title: string;
  detail: string;
  time: string;
}

export interface RoadmapStep {
  phase: string;
  title: string;
  description: string;
}

export const primaryNavigation: SiteNavItem[] = [
  { label: "Tutorials", href: "/tutorials", description: "Structured learning content" },
  { label: "Questions", href: "/questions", description: "High-signal problem solving" },
  { label: "Discussions", href: "/discussions", description: "Open technical conversation" },
  { label: "Resources", href: "/resources", description: "Cheat sheets and files" },
  { label: "Projects", href: "/projects", description: "Showcase real work" },
  { label: "Topics", href: "/topics", description: "Topic hubs and learning paths" },
];

export const secondaryNavigation: SiteNavItem[] = [
  { label: "Search", href: "/search", description: "Find answers fast" },
  { label: "Dashboard", href: "/dashboard", description: "Your activity and drafts" },
  { label: "Profile", href: "/profile", description: "Your public presence" },
  { label: "Admin", href: "/admin", description: "Moderation and governance" },
];

export const platformStats: StatItem[] = [
  { label: "Seed tutorials", value: "24", detail: "Published high-quality guides from day one" },
  { label: "Topic hubs", value: "16", detail: "Organized around the most useful technical areas" },
  { label: "Content types", value: "5", detail: "Tutorials, questions, discussions, resources, projects" },
  { label: "Core promise", value: "1", detail: "A single place to learn, ask, share, and build" },
];

export const topics: TopicItem[] = [
  {
    slug: "linux",
    name: "Linux",
    description: "Install, repair, and administer Linux systems with confidence.",
    count: "48 posts",
    highlighted: "Ubuntu install guides, GRUB repair, and disk partitioning",
  },
  {
    slug: "networking",
    name: "Networking",
    description: "Understand connectivity, routing, troubleshooting, and DNS.",
    count: "31 posts",
    highlighted: "Practical debugging flows for real network problems",
  },
  {
    slug: "devops",
    name: "DevOps",
    description: "Ship and operate software with Docker, Kubernetes, and cloud tooling.",
    count: "36 posts",
    highlighted: "Containers, deployments, observability, and release workflows",
  },
  {
    slug: "programming",
    name: "Programming",
    description: "Learn language fundamentals, patterns, and debugging techniques.",
    count: "52 posts",
    highlighted: "Clean examples for modern development workflows",
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    description: "Build safer systems and recognize common risks.",
    count: "19 posts",
    highlighted: "Practical security habits for developers and admins",
  },
  {
    slug: "cloud",
    name: "Cloud Computing",
    description: "Deploy, monitor, and scale systems in cloud environments.",
    count: "27 posts",
    highlighted: "Production thinking for infra and app teams",
  },
];

export const tutorials: TutorialDetail[] = [
  {
    slug: "install-ubuntu",
    href: "/tutorials/install-ubuntu",
    type: "tutorial",
    badge: "Featured tutorial",
    title: "Install Ubuntu cleanly on a new machine",
    summary: "A step-by-step guide covering boot media, BIOS/UEFI setup, partitioning, and first boot checks.",
    topic: "Linux",
    meta: ["12 min read", "Beginner", "Updated this week"],
    stats: [
      { label: "Claps", value: "1.9k" },
      { label: "Comments", value: "84" },
      { label: "Saved", value: "642" },
    ],
    heroNote: "This guide is designed to keep the install process calm, safe, and repeatable.",
    sections: [
      {
        title: "Before you begin",
        body: "Verify the ISO checksum, back up the existing drive, and confirm whether your firmware uses UEFI or legacy BIOS.",
      },
      {
        title: "Prepare the installer",
        body: "Use a reliable USB tool, select GPT partitioning for modern hardware, and double-check the target device before writing anything.",
      },
      {
        title: "First boot validation",
        body: "After the install, confirm networking, updates, graphics, and boot order before installing additional packages.",
      },
    ],
    steps: [
      "Download the Ubuntu ISO from the official source.",
      "Create bootable media and verify the checksum.",
      "Enter BIOS/UEFI and set the USB drive as the first boot device.",
      "Choose the installation type and partition layout carefully.",
      "Complete the setup, reboot, and run the first update cycle.",
    ],
    warnings: [
      "Do not proceed without confirming which disk is being erased.",
      "If dual booting, back up both operating systems before partitioning.",
    ],
    tips: [
      "Use a wired connection for the first update if possible.",
      "Take screenshots of partition layouts before confirming changes.",
    ],
    faq: [
      { question: "Should I choose GPT or MBR?", answer: "For modern hardware and UEFI, GPT is the safer default." },
      { question: "Can I dual boot later?", answer: "Yes, but planning the partition layout in advance makes the process much safer." },
    ],
    related: ["dual-boot-windows-linux", "repair-grub-after-update", "partition-ssd-safely"],
  },
  {
    slug: "dual-boot-windows-linux",
    href: "/tutorials/dual-boot-windows-linux",
    type: "tutorial",
    badge: "Popular guide",
    title: "Dual boot Windows and Linux without breaking either install",
    summary: "A practical path through partition sizing, boot order, bootloader setup, and recovery planning.",
    topic: "Operating Systems",
    meta: ["16 min read", "Intermediate", "Bootloader section included"],
    stats: [
      { label: "Claps", value: "3.4k" },
      { label: "Comments", value: "143" },
      { label: "Saved", value: "1.2k" },
    ],
    heroNote: "The goal here is not just installation. It is recovery safety after the install finishes.",
    sections: [
      {
        title: "Plan the storage layout",
        body: "Shrink the Windows partition first, leave enough free space for Linux, and identify where GRUB will live.",
      },
      {
        title: "Install Linux carefully",
        body: "Choose the manual partitioning option when needed so you can control the mount points and avoid wiping the wrong disk.",
      },
    ],
    steps: [
      "Back up Windows and create recovery media.",
      "Disable fast startup and verify disk health.",
      "Shrink the Windows partition from Disk Management.",
      "Install Linux into the new free space.",
      "Test both boot entries and document the recovery steps.",
    ],
    warnings: [
      "Fast startup and hibernation can complicate shared disk access.",
      "If secure boot is enabled, confirm your Linux distribution supports it cleanly.",
    ],
    tips: [
      "Leave extra free space for updates and future packages.",
      "Capture the boot menu layout before making changes.",
    ],
    faq: [
      { question: "Should Windows or Linux be installed first?", answer: "Windows first is usually simpler for mixed boot environments." },
      { question: "What if the bootloader disappears?", answer: "A recovery guide should be linked from this tutorial and stored separately." },
    ],
    related: ["install-ubuntu", "repair-grub-after-update", "partition-ssd-safely"],
  },
  {
    slug: "repair-grub-after-update",
    href: "/tutorials/repair-grub-after-update",
    type: "tutorial",
    badge: "Recovery guide",
    title: "Repair GRUB after a Windows or firmware update",
    summary: "A calm recovery checklist for restoring boot access after bootloader problems.",
    topic: "Boot and Recovery",
    meta: ["8 min read", "Intermediate", "Recovery checklist"],
    stats: [
      { label: "Claps", value: "2.6k" },
      { label: "Comments", value: "67" },
      { label: "Saved", value: "884" },
    ],
    heroNote: "This is a troubleshooting workflow, so the order of actions matters.",
    sections: [
      {
        title: "Confirm the failure mode",
        body: "Identify whether the system cannot find GRUB, defaults to the wrong entry, or fails before the boot menu appears.",
      },
      {
        title: "Use live media for recovery",
        body: "Mount the Linux partitions, chroot into the system, and rebuild the bootloader from a controlled environment.",
      },
    ],
    steps: [
      "Boot from a live USB.",
      "Identify the Linux root and EFI partitions.",
      "Mount the partitions and chroot into the installed system.",
      "Reinstall the bootloader package.",
      "Regenerate the boot menu and reboot.",
    ],
    warnings: [
      "Avoid writing to the wrong disk when mounting partitions.",
      "If Secure Boot settings changed, verify them before assuming corruption.",
    ],
    tips: [
      "Keep a note of partition UUIDs for future recovery work.",
      "Document the original boot order after everything is fixed.",
    ],
    faq: [
      { question: "Will this work for every distro?", answer: "The recovery pattern is similar, but package names may differ." },
      { question: "Do I need internet access?", answer: "Some package reinstall steps may require it, so plan ahead." },
    ],
    related: ["install-ubuntu", "dual-boot-windows-linux", "partition-ssd-safely"],
  },
  {
    slug: "git-basics-for-beginners",
    href: "/tutorials/git-basics-for-beginners",
    type: "tutorial",
    badge: "Getting started",
    title: "Git basics for beginners who want to stop losing work",
    summary: "Learn commits, branches, pull requests, and the safe habits that keep code history useful.",
    topic: "Programming",
    meta: ["10 min read", "Beginner", "Includes commands"],
    stats: [
      { label: "Claps", value: "4.8k" },
      { label: "Comments", value: "196" },
      { label: "Saved", value: "1.5k" },
    ],
    heroNote: "The point of Git is not memorizing syntax. The point is understanding the history model.",
    sections: [
      {
        title: "Core mental model",
        body: "Git tracks snapshots, not just files. Once that clicks, commits and branches become easier to reason about.",
      },
      {
        title: "Daily workflow",
        body: "Create a branch, make a focused change, review the diff, commit with a clear message, and push for review.",
      },
    ],
    steps: [
      "Initialize or clone a repository.",
      "Check the status before editing.",
      "Stage only the files you intended to change.",
      "Commit with a concise message.",
      "Push the branch and open a pull request.",
    ],
    warnings: [
      "Avoid force-pushing unless you understand the impact on collaborators.",
      "Never commit secrets or private keys.",
    ],
    tips: [
      "Use git diff often.",
      "Smaller commits are easier to review and revert.",
    ],
    faq: [
      { question: "What is the difference between staging and committing?", answer: "Staging chooses what goes into the next snapshot; committing records it." },
      { question: "Should beginners use Git from the terminal?", answer: "Yes, because it builds a useful mental model even if you later use a GUI." },
    ],
    related: ["docker-basics-for-beginners", "install-ubuntu", "branching-models"],
  },
];

export const questions: QuestionDetail[] = [
  {
    slug: "grub-does-not-show-after-windows-update",
    href: "/questions/grub-does-not-show-after-windows-update",
    type: "question",
    badge: "Resolved question",
    title: "GRUB stopped showing after a Windows update. How do I recover it safely?",
    summary: "A member is looking for the safest recovery path after a Windows update changed boot behavior.",
    topic: "Boot and Recovery",
    meta: ["Accepted answer", "3 answers", "Asked 2 days ago"],
    stats: [
      { label: "Votes", value: "+42" },
      { label: "Views", value: "1.8k" },
      { label: "Bookmarks", value: "219" },
    ],
    votes: "+42",
    acceptedAnswer: "Boot from live media, mount the Linux install, chroot into it, reinstall the bootloader, and regenerate the config.",
    answers: [
      {
        author: "Nadia",
        body: "The safest path is to repair from a live USB instead of trying random boot settings. Confirm the EFI partition, mount the install, chroot, and reinstall the bootloader package.",
        accepted: true,
      },
      {
        author: "Omar",
        body: "Check whether Windows switched the firmware boot order. Sometimes the bootloader is fine and the system just stops choosing it.",
      },
      {
        author: "Lina",
        body: "If secure boot settings changed, make sure your Linux install still matches the firmware configuration before assuming corruption.",
      },
    ],
    related: ["repair-grub-after-update", "dual-boot-windows-linux", "bios-vs-uefi"],
  },
  {
    slug: "best-way-to-partition-a-sata-ssd",
    href: "/questions/best-way-to-partition-a-sata-ssd",
    type: "question",
    badge: "Community answer",
    title: "What is the best way to partition a SATA SSD for Windows and Linux?",
    summary: "A member wants a practical partition layout that keeps both operating systems maintainable.",
    topic: "Storage",
    meta: ["8 answers", "Popular", "Asked last week"],
    stats: [
      { label: "Votes", value: "+31" },
      { label: "Views", value: "2.4k" },
      { label: "Bookmarks", value: "184" },
    ],
    votes: "+31",
    acceptedAnswer: "Use GPT, keep an EFI partition, leave extra free space, and avoid over-partitioning unless you have a specific reason.",
    answers: [
      {
        author: "Tara",
        body: "A simple layout usually wins: EFI, Windows system partition, Linux root, and optionally home if you want separation.",
        accepted: true,
      },
      {
        author: "Ken",
        body: "Do not create too many small partitions unless you are managing multiple operating systems or encrypted volumes.",
      },
    ],
    related: ["partition-ssd-safely", "dual-boot-windows-linux", "install-ubuntu"],
  },
  {
    slug: "docker-compose-vs-kubernetes",
    href: "/questions/docker-compose-vs-kubernetes",
    type: "question",
    badge: "Discussion-worthy",
    title: "When should I use Docker Compose instead of Kubernetes?",
    summary: "A practical comparison for developers deciding how much orchestration they actually need.",
    topic: "DevOps",
    meta: ["5 answers", "Popular", "Updated today"],
    stats: [
      { label: "Votes", value: "+28" },
      { label: "Views", value: "1.6k" },
      { label: "Bookmarks", value: "147" },
    ],
    votes: "+28",
    acceptedAnswer: "Compose is usually the right choice for local development and small deployments. Kubernetes earns its cost when you need orchestration, scaling, and resilience across many services.",
    answers: [
      {
        author: "Mila",
        body: "If your team only needs one or two services, Compose keeps the workflow simple and understandable.",
        accepted: true,
      },
      {
        author: "Ben",
        body: "Kubernetes is powerful, but the operational overhead should be justified by the scale and failure patterns you actually have.",
      },
    ],
    related: ["docker-basics-for-beginners", "kubernetes-practical-intro", "devops-deployment-flow"],
  },
  {
    slug: "why-uefi-matters-for-modern-pcs",
    href: "/questions/why-uefi-matters-for-modern-pcs",
    type: "question",
    badge: "Concept question",
    title: "Why does UEFI matter for modern PCs instead of legacy BIOS?",
    summary: "A beginner wants a practical explanation of boot firmware differences.",
    topic: "Operating Systems",
    meta: ["2 answers", "Beginner-friendly", "Asked today"],
    stats: [
      { label: "Votes", value: "+19" },
      { label: "Views", value: "931" },
      { label: "Bookmarks", value: "108" },
    ],
    votes: "+19",
    acceptedAnswer: "UEFI supports modern disk layouts, boot entries, and Secure Boot features that legacy BIOS never handled cleanly.",
    answers: [
      {
        author: "Iris",
        body: "UEFI is not just a replacement for BIOS. It changes the way firmware stores boot entries and how modern systems interact with disks.",
        accepted: true,
      },
    ],
    related: ["install-ubuntu", "dual-boot-windows-linux", "bios-vs-uefi"],
  },
];

export const discussions: DiscussionDetail[] = [
  {
    slug: "windows-vs-linux-for-students",
    href: "/discussions/windows-vs-linux-for-students",
    type: "discussion",
    badge: "Hot discussion",
    title: "Windows vs Linux for students in 2026",
    summary: "A broader conversation about defaults, learning value, workflows, and long-term habits.",
    topic: "Operating Systems",
    meta: ["38 replies", "Trending", "Active now"],
    stats: [
      { label: "Upvotes", value: "214" },
      { label: "Replies", value: "38" },
      { label: "Participants", value: "21" },
    ],
    participants: "21 participants",
    posts: [
      {
        author: "Asha",
        body: "Linux teaches the command line, system structure, and recovery habits earlier, but Windows still matters for compatibility in many classrooms.",
      },
      {
        author: "Jon",
        body: "The best answer is often dual booting or using both where practical. The goal is not ideology; it is learning how systems behave.",
      },
      {
        author: "Marta",
        body: "Students should consider the software they need first. The platform should help them make that decision instead of framing it as a fan debate.",
      },
    ],
    related: ["best-linux-distro-for-new-users", "dual-boot-windows-linux", "ubuntu-on-laptops"],
  },
  {
    slug: "best-way-to-learn-devops",
    href: "/discussions/best-way-to-learn-devops",
    type: "discussion",
    badge: "Learning debate",
    title: "What is the best way to learn DevOps without getting overwhelmed?",
    summary: "People compare labs, projects, certifications, and the order of topics.",
    topic: "DevOps",
    meta: ["24 replies", "Popular", "Shared by 6 authors"],
    stats: [
      { label: "Upvotes", value: "176" },
      { label: "Replies", value: "24" },
      { label: "Participants", value: "13" },
    ],
    participants: "13 participants",
    posts: [
      { author: "Priya", body: "Start with Linux, networking, Git, Docker, and one deployment workflow before you touch orchestration." },
      { author: "Sam", body: "Small projects teach more than chasing every tool in the ecosystem. Build one service and keep improving the deployment path." },
    ],
    related: ["docker-basics-for-beginners", "kubernetes-practical-intro", "git-basics-for-beginners"],
  },
  {
    slug: "should-tech-communities-curate-more",
    href: "/discussions/should-tech-communities-curate-more",
    type: "discussion",
    badge: "Platform discussion",
    title: "Should technical communities curate more and post less?",
    summary: "A meta conversation about content quality, trust, and signal-to-noise ratio.",
    topic: "Community",
    meta: ["19 replies", "Editorial", "Pinned topic"],
    stats: [
      { label: "Upvotes", value: "142" },
      { label: "Replies", value: "19" },
      { label: "Participants", value: "11" },
    ],
    participants: "11 participants",
    posts: [
      { author: "Lydia", body: "A high-quality seed library makes a new platform useful before the community grows." },
      { author: "Noah", body: "Community contributions matter, but curation is what keeps the knowledge base searchable and trustworthy." },
    ],
    related: ["content-governance", "tutorial-first-launch", "trust-levels"],
  },
];

export const resources: ResourceDetail[] = [
  {
    slug: "linux-troubleshooting-cheatsheet",
    href: "/resources/linux-troubleshooting-cheatsheet",
    type: "resource",
    badge: "Cheat sheet",
    title: "Linux troubleshooting cheat sheet",
    summary: "A compact reference for boot checks, disk inspection, logs, and common recovery commands.",
    topic: "Linux",
    meta: ["PDF", "2 pages", "Most downloaded"],
    stats: [
      { label: "Downloads", value: "4.2k" },
      { label: "Saves", value: "881" },
      { label: "Comments", value: "31" },
    ],
    format: "PDF",
    fileSize: "1.8 MB",
    downloads: "4.2k downloads",
    previewPoints: [
      "Live boot recovery checklist",
      "Useful disk and partition commands",
      "GRUB, UEFI, and log inspection shortcuts",
    ],
    related: ["repair-grub-after-update", "partition-ssd-safely", "install-ubuntu"],
  },
  {
    slug: "developer-notes-template",
    href: "/resources/developer-notes-template",
    type: "resource",
    badge: "Template",
    title: "Developer notes template for technical learning",
    summary: "A reusable note structure for tutorials, debugging sessions, and project postmortems.",
    topic: "Productivity",
    meta: ["Markdown", "Reusable", "Copy template"],
    stats: [
      { label: "Downloads", value: "2.7k" },
      { label: "Saves", value: "613" },
      { label: "Comments", value: "18" },
    ],
    format: "Markdown",
    fileSize: "24 KB",
    downloads: "2.7k downloads",
    previewPoints: [
      "Problem statement block",
      "Commands and results section",
      "Next actions and follow-up checklist",
    ],
    related: ["git-basics-for-beginners", "project-postmortem-template", "debugging-notes"],
  },
  {
    slug: "docker-compose-starter",
    href: "/resources/docker-compose-starter",
    type: "resource",
    badge: "Starter kit",
    title: "Docker Compose starter for local development",
    summary: "A small, clean starter setup for multi-service local environments.",
    topic: "DevOps",
    meta: ["YAML", "Starter kit", "Local dev"],
    stats: [
      { label: "Downloads", value: "3.1k" },
      { label: "Saves", value: "702" },
      { label: "Comments", value: "24" },
    ],
    format: "YAML",
    fileSize: "6 KB",
    downloads: "3.1k downloads",
    previewPoints: [
      "App, database, and cache examples",
      "Environment variable notes",
      "Local-first workflow without orchestration overhead",
    ],
    related: ["docker-basics-for-beginners", "devops-deployment-flow", "kubernetes-practical-intro"],
  },
];

export const projects: ProjectDetail[] = [
  {
    slug: "personal-knowledge-dashboard",
    href: "/projects/personal-knowledge-dashboard",
    type: "project",
    badge: "Project showcase",
    title: "Personal knowledge dashboard for technical learning",
    summary: "A dashboard that tracks tutorials, notes, bookmarks, and open questions across several topics.",
    topic: "Software Engineering",
    meta: ["Next.js", "PostgreSQL", "Open source"],
    stats: [
      { label: "Stars", value: "1.1k" },
      { label: "Forks", value: "94" },
      { label: "Builds", value: "47" },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind", "Redis"],
    highlights: [
      "Unified reading and note capture flow",
      "Topic-based bookmarks and summaries",
      "Progress dashboard for learning journeys",
    ],
    lessons: [
      "Keep the input flow short.",
      "Make content state obvious.",
      "Let users reconnect notes to topic hubs.",
    ],
    related: ["developer-notes-template", "tutorial-first-platform", "search-experience-study"],
  },
  {
    slug: "grub-recovery-lab",
    href: "/projects/grub-recovery-lab",
    type: "project",
    badge: "Lab project",
    title: "GRUB recovery lab with simulated boot failures",
    summary: "A safe training project for practicing boot repair steps before touching real hardware.",
    topic: "Linux",
    meta: ["Virtual machines", "Recovery", "Education"],
    stats: [
      { label: "Stars", value: "764" },
      { label: "Forks", value: "52" },
      { label: "Builds", value: "19" },
    ],
    stack: ["VirtualBox", "Bash", "Ubuntu", "UEFI", "Disk images"],
    highlights: [
      "Repeatable failure scenarios",
      "Recovery notes for each boot issue",
      "Links directly into the troubleshooting tutorials",
    ],
    lessons: [
      "Practice boot repair in a lab first.",
      "Document the exact changes that caused the failure.",
      "Treat recovery as a process, not a guess.",
    ],
    related: ["repair-grub-after-update", "dual-boot-windows-linux", "install-ubuntu"],
  },
  {
    slug: "community-docs-workbench",
    href: "/projects/community-docs-workbench",
    type: "project",
    badge: "Open source",
    title: "Community docs workbench for structured technical writing",
    summary: "A content editor focused on tutorials, checkpoints, warnings, and learning paths.",
    topic: "Writing Tools",
    meta: ["Open source", "Docs", "Design system"],
    stats: [
      { label: "Stars", value: "583" },
      { label: "Forks", value: "37" },
      { label: "Builds", value: "12" },
    ],
    stack: ["TypeScript", "Markdown", "Editor UI", "Design tokens"],
    highlights: [
      "Structured tutorial sections",
      "Preview-first editing",
      "Related content linking",
    ],
    lessons: [
      "Writing tools need strong defaults.",
      "A structured editor reduces low-quality posts.",
      "Preview and formatting should feel immediate.",
    ],
    related: ["developer-notes-template", "tutorial-first-launch", "content-governance"],
  },
];

export const notifications: NotificationItem[] = [
  { title: "Your tutorial was featured in Linux", detail: "Install Ubuntu cleanly on a new machine", time: "10 minutes ago" },
  { title: "New answer on your question", detail: "GRUB stopped showing after a Windows update", time: "1 hour ago" },
  { title: "Moderator note added", detail: "Duplicate topic merged into a canonical thread", time: "Yesterday" },
];

export const roadmap: RoadmapStep[] = [
  {
    phase: "Foundation",
    title: "Ship the reading and publishing core",
    description: "Publish tutorials, read public content, browse topics, and search across the platform.",
  },
  {
    phase: "Community",
    title: "Activate questions, answers, and discussions",
    description: "Give users a structured place to ask, answer, and debate technical decisions.",
  },
  {
    phase: "Trust",
    title: "Add moderation and role-based governance",
    description: "Keep quality high with reports, audit logs, trust levels, and clear permissions.",
  },
  {
    phase: "Scale",
    title: "Improve search, analytics, and performance",
    description: "Strengthen discovery, observability, and automation once usage confirms the path.",
  },
];

export const trustLevels = [
  { label: "Guest", detail: "Browse public content and explore the platform before signing up." },
  { label: "Member", detail: "Ask questions, join discussions, save content, and follow topics." },
  { label: "Author", detail: "Publish structured tutorials and contribute high-signal knowledge." },
  { label: "Moderator", detail: "Keep quality high with reports, cleanup, and duplicate handling." },
  { label: "Administrator", detail: "Manage categories, roles, analytics, and platform-wide governance." },
];

export const featuredSearchTerms = [
  "install ubuntu",
  "repair grub",
  "dual boot windows linux",
  "docker compose",
  "git basics",
  "network troubleshooting",
];

export function findBySlug<T extends { slug: string }>(collection: T[], slug: string) {
  return collection.find((item) => item.slug === slug);
}

export function searchContent(query: string) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return { tutorials, questions, discussions, resources, projects };
  }

  const matches = (value: string) => value.toLowerCase().includes(normalized);

  return {
    tutorials: tutorials.filter((item) => matches(item.title) || matches(item.summary) || matches(item.topic)),
    questions: questions.filter((item) => matches(item.title) || matches(item.summary) || matches(item.topic)),
    discussions: discussions.filter((item) => matches(item.title) || matches(item.summary) || matches(item.topic)),
    resources: resources.filter((item) => matches(item.title) || matches(item.summary) || matches(item.topic)),
    projects: projects.filter((item) => matches(item.title) || matches(item.summary) || matches(item.topic)),
  };
}

type PlainRecord = object;

async function loadCollection<T extends PlainRecord>(collectionName: string, fallback: T[]): Promise<T[]> {
  try {
    const database = await getDatabase();
    const documents = await database.collection<T>(collectionName).find({}).sort({ _id: 1 }).toArray();

    if (!documents.length) {
      return fallback;
    }

    return documents.map((document) => {
      const { _id, ...rest } = document as T & { _id?: unknown };
      return rest as T;
    });
  } catch {
    return fallback;
  }
}

export async function getTopics(): Promise<TopicItem[]> {
  return loadCollection<TopicItem>("topics", topics);
}

export async function getTutorials(): Promise<TutorialDetail[]> {
  return loadCollection<TutorialDetail>("tutorials", tutorials);
}

export async function getQuestions(): Promise<QuestionDetail[]> {
  return loadCollection<QuestionDetail>("questions", questions);
}

export async function getDiscussions(): Promise<DiscussionDetail[]> {
  return loadCollection<DiscussionDetail>("discussions", discussions);
}

export async function getResources(): Promise<ResourceDetail[]> {
  return loadCollection<ResourceDetail>("resources", resources);
}

export async function getProjects(): Promise<ProjectDetail[]> {
  return loadCollection<ProjectDetail>("projects", projects);
}

export async function getTutorialBySlug(slug: string): Promise<TutorialDetail | undefined> {
  const collection = await getTutorials();
  return collection.find((item) => item.slug === slug);
}

export async function getQuestionBySlug(slug: string): Promise<QuestionDetail | undefined> {
  const collection = await getQuestions();
  return collection.find((item) => item.slug === slug);
}

export async function getDiscussionBySlug(slug: string): Promise<DiscussionDetail | undefined> {
  const collection = await getDiscussions();
  return collection.find((item) => item.slug === slug);
}

export async function getResourceBySlug(slug: string): Promise<ResourceDetail | undefined> {
  const collection = await getResources();
  return collection.find((item) => item.slug === slug);
}

export async function getProjectBySlug(slug: string): Promise<ProjectDetail | undefined> {
  const collection = await getProjects();
  return collection.find((item) => item.slug === slug);
}

export async function getSearchContent(query: string): Promise<{
  tutorials: TutorialDetail[];
  questions: QuestionDetail[];
  discussions: DiscussionDetail[];
  resources: ResourceDetail[];
  projects: ProjectDetail[];
}> {
  const [tutorialItems, questionItems, discussionItems, resourceItems, projectItems] = await Promise.all([
    getTutorials(),
    getQuestions(),
    getDiscussions(),
    getResources(),
    getProjects(),
  ]);

  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return {
      tutorials: tutorialItems,
      questions: questionItems,
      discussions: discussionItems,
      resources: resourceItems,
      projects: projectItems,
    };
  }

  const matches = (value: string) => value.toLowerCase().includes(normalized);

  return {
    tutorials: tutorialItems.filter((item) => matches(item.title) || matches(item.summary) || matches(item.topic)),
    questions: questionItems.filter((item) => matches(item.title) || matches(item.summary) || matches(item.topic)),
    discussions: discussionItems.filter((item) => matches(item.title) || matches(item.summary) || matches(item.topic)),
    resources: resourceItems.filter((item) => matches(item.title) || matches(item.summary) || matches(item.topic)),
    projects: projectItems.filter((item) => matches(item.title) || matches(item.summary) || matches(item.topic)),
  };
}
