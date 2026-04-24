import Link from 'next/link';

export function PageHeader({ title, actionLabel, actionHref }: { title: string; actionLabel?: string; actionHref?: string }) {
  return (
    <header className="pageHeader">
      <h1>{title}</h1>
      {actionLabel && actionHref ? (
        <Link href={actionHref} className="primaryBtn">
          {actionLabel}
        </Link>
      ) : null}
    </header>
  );
}
