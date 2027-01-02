import Link from 'next/link';
import { BookOpen, GitPullRequest, MessageSquarePlus, NotebookPen, Star } from 'lucide-react';
import { contributingUrl, editUrl, newFieldReportUrl, newIssueUrl, repoUrl } from '@/lib/shared';

/** Footer shown on every guide page: star the repo, or extend the page through an issue or pull request. */
export function PageContribute({ path, title, url }: { path: string; title: string; url: string }) {
  const links = [
    {
      href: newIssueUrl({ title, url }),
      icon: MessageSquarePlus,
      label: 'Open an issue',
      hint: 'Something missing, wrong or outdated',
    },
    {
      href: editUrl(path),
      icon: GitPullRequest,
      label: 'Send a pull request',
      hint: 'Edit this page or add a source',
    },
    {
      href: newFieldReportUrl,
      icon: NotebookPen,
      label: 'Share your story',
      hint: 'A loop you ran: what worked, what broke',
    },
  ];

  return (
    <aside className="not-prose mt-14 rounded-xl border bg-fd-card/60 p-5">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold">Did this page help?</p>
          <p className="text-sm text-fd-muted-foreground">
            Star the repo so more people find it, or add what you know.
          </p>
        </div>
        <StarButton />
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {links.map(({ href, icon: Icon, label, hint }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="group rounded-lg border bg-fd-background p-3 transition-colors hover:border-fd-primary/60 hover:bg-fd-accent"
          >
            <span className="flex items-center gap-2 text-sm font-medium">
              <Icon className="size-4 text-fd-primary" />
              {label}
            </span>
            <span className="mt-1 block text-xs text-fd-muted-foreground">{hint}</span>
          </a>
        ))}
      </div>
    </aside>
  );
}

/** Home page call to action: star the repo, or extend the guide. */
export function HomeContribute() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6">
      <div className="flex flex-col gap-5 rounded-2xl border border-fd-primary/40 bg-fd-accent p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div>
          <h2 className="mb-2 text-2xl font-semibold tracking-tight">Help extend the guide</h2>
          <p className="max-w-2xl text-fd-muted-foreground text-pretty">
            loop.fun is open source and free to reuse. If it helps you, star the repo so more people find it. If
            something is missing or wrong, open an issue or send a pull request.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <StarButton />
          <a href={newIssueUrl()} target="_blank" rel="noreferrer" className={secondaryButton}>
            <MessageSquarePlus className="size-4 text-fd-primary" />
            Open an issue
          </a>
          <a href={contributingUrl} target="_blank" rel="noreferrer" className={secondaryButton}>
            <GitPullRequest className="size-4 text-fd-primary" />
            Send a pull request
          </a>
        </div>
      </div>
    </section>
  );
}

function StarButton() {
  return (
    <a href={repoUrl} target="_blank" rel="noreferrer" className={primaryButton}>
      <Star className="size-4" />
      Star on GitHub
    </a>
  );
}

type CTALink = { href: string; label: string };

const primaryButton =
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-fd-primary px-4 py-2 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90';
const secondaryButton =
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border bg-fd-card px-4 py-2 text-sm font-medium transition-colors hover:bg-fd-accent';

/**
 * The main "share your story" call to action, used on the stories index.
 * With `lead`, an internal link is shown first as the primary button and "Share your story"
 * becomes secondary.
 */
export function FieldReportCTA({ lead }: { lead?: CTALink } = {}) {
  return (
    <div className="not-prose my-8 flex flex-col gap-4 rounded-2xl border border-fd-primary/40 bg-fd-accent p-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-lg font-semibold">{lead ? 'New to loops, or running them already?' : 'Running loops? Share your story.'}</p>
        <p className="text-sm text-fd-muted-foreground">
          {lead
            ? "Start with the basics, or share a loop you've run so we can learn from each other."
            : "What you set up, what happened, what it cost. Failures teach as much as wins. Let's learn from each other."}
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        {lead ? (
          <Link href={lead.href} className={primaryButton}>
            <BookOpen className="size-4" />
            {lead.label}
          </Link>
        ) : null}
        <a href={newFieldReportUrl} target="_blank" rel="noreferrer" className={lead ? secondaryButton : primaryButton}>
          <NotebookPen className={lead ? 'size-4 text-fd-primary' : 'size-4'} />
          Share your story
        </a>
      </div>
    </div>
  );
}
