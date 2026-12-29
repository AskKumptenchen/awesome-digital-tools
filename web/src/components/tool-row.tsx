import Link from 'next/link';
import type { Row } from '@/lib/rows';
import { StatusPill, Tag } from './ui';

export function ToolRow({ row, compact = false }: { row: Row; compact?: boolean }) {
  return (
    <li className="row">
      <Link className="row-link" href={`/tools/${row.id}`}>
        <span className="row-name">{row.name}</span>
        <span className="row-desc">{row.description}</span>
        <span className="row-meta">
          <span className="row-tags">
            {row.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </span>
          <span className="row-status">
            {row.date ? <span className="row-date">{row.date}</span> : null}
            <span>{row.flags.join(compact ? ' ' : ' · ')}</span>
            <StatusPill status={row.status} />
          </span>
        </span>
      </Link>
    </li>
  );
}

export function ToolRows({ rows, compact = false }: { rows: Row[]; compact?: boolean }) {
  return (
    <ul className={`rows ${compact ? 'rows-compact' : ''}`}>
      {rows.map((row) => (
        <ToolRow key={row.id} row={row} compact={compact} />
      ))}
    </ul>
  );
}
