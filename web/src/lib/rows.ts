import { flagsLine, human, pricingLabel } from './format';
import type { SearchTool, Tool } from './types';

export interface Row {
  id: string;
  name: string;
  description: string;
  tags: string[];
  flags: string[];
  status: string;
  date?: string;
}

/** Row for a full Tool (category names resolved on the server). */
export function rowFromTool(
  t: Tool,
  cats: Record<string, string>,
  opts: { showCats?: boolean; showDate?: boolean; compact?: boolean } = {},
): Row {
  const { showCats = true, showDate = false, compact = false } = opts;
  const tags = showCats
    ? compact
      ? t.categories?.[0]
        ? [cats[t.categories[0]] ?? t.categories[0]]
        : []
      : (t.categories ?? []).slice(0, 2).map((c) => cats[c] ?? c)
    : [];
  const flags = compact ? [human(t.pricing.model)] : flagsLine(t);
  return {
    id: t.id,
    name: t.name,
    description: t.description,
    tags,
    flags,
    status: t.verification.status,
    date: showDate ? (t.added_at ?? undefined) : undefined,
  };
}

/** Same shape, built from a search-index record (client-side, no category map). */
export function rowFromSearchTool(t: SearchTool, cats: Record<string, string>): Row {
  const bits = [pricingLabel(t.pricing.model)];
  if (t.self_hosted) bits.push('self-hosted');
  if (t.no_signup) bits.push('no signup');
  if (t.integrations?.cli) bits.push('CLI');
  if (t.integrations?.api) bits.push('API');
  if (t.integrations?.mcp) bits.push('MCP');
  if (t.status === 'unmaintained') bits.push('archived');
  return {
    id: t.id,
    name: t.name,
    description: t.description,
    tags: (t.categories ?? []).slice(0, 2).map((c) => cats[c] ?? c),
    flags: bits,
    status: t.verification.status,
  };
}
