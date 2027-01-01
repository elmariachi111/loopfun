'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { docsRoute, formatDate, snapshotMaxAgeDays } from '@/lib/shared';

/**
 * The line under a page title saying when its sources were last checked. The site is a static
 * export, so the age of a snapshot page is worked out in the reader's browser, not at build time.
 */
export function SourcesChecked({ date, snapshot }: { date: string; snapshot: boolean }) {
  const [outdated, setOutdated] = useState(false);

  useEffect(() => {
    const ageInDays = (Date.now() - Date.parse(date)) / 86_400_000;
    setOutdated(snapshot && ageInDays > snapshotMaxAgeDays);
  }, [date, snapshot]);

  return (
    <p className="text-sm text-fd-muted-foreground">
      <Link href={`${docsRoute}#sources-checked`} className="underline decoration-dotted underline-offset-4">
        Sources checked
      </Link>{' '}
      <time dateTime={date}>{formatDate(date)}</time>
      {outdated && '. This page covers a fast-moving topic and may be out of date.'}
    </p>
  );
}
