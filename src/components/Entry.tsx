import type { ReactNode } from 'react';

/** One row: title · subtitle on the left, dates or a link on the right, a line of text below. */
export default function Entry({
  title,
  subtitle,
  aside,
  children,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="entry">
      <div className="entry-head">
        <h3>
          {title}
          {subtitle && <span> · {subtitle}</span>}
        </h3>
        {aside && <span className="dates">{aside}</span>}
      </div>
      {children && <p>{children}</p>}
    </div>
  );
}
