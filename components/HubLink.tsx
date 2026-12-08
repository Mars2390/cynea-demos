import Link from 'next/link';

/**
 * "← Back to Demos": one click from anywhere in a suite back to the hub, so a
 * viewer deep in a demo never has to press Back step by step. Muted DM Sans
 * 14px, cyan on hover; phones get the short "← Hub".
 *
 * DemoShell puts it at the head of the step header, left of the wordmark. The
 * hero and ready screens have no header, so they pin it to the top-left
 * corner (`corner`), mirroring the look switch on the right and clearing the
 * sticky "Demo mode" banner.
 */
export function HubLink({ corner = false }: { corner?: boolean }) {
  const link = (
    <Link
      href="/"
      aria-label="Back to all demos"
      className="demo-tap inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-sans text-[14px] text-muted transition-colors hover:text-accent"
    >
      <span aria-hidden>←</span>
      <span className="sm:hidden">Hub</span>
      <span className="hidden sm:inline">Back to Demos</span>
    </Link>
  );

  if (!corner) return link;
  // Same band as the look switch (top-12, h-7) so the two corners line up.
  return (
    <div className="absolute left-4 top-12 z-10 flex h-7 items-center sm:left-5">
      {link}
    </div>
  );
}
