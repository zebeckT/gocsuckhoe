import React from 'react';
import Link from 'next/link';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumb({
  items,
  innerClassName,
}: {
  items: BreadcrumbItem[];
  innerClassName?: string;
}) {
  const content = (
    <span>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && ' » '}
            {isLast || !item.href ? (
              <span className="breadcrumb_last" aria-current="page">
                {item.label}
              </span>
            ) : (
              <span>
                <Link href={item.href}>{item.label}</Link>
              </span>
            )}
          </React.Fragment>
        );
      })}
    </span>
  );

  return (
    <div id="breadcrumb">
      <div className="container">
        {innerClassName ? <div className={innerClassName}>{content}</div> : content}
      </div>
    </div>
  );
}
