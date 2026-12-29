import type { Tool } from './types';

export const PLATFORM_NAMES: Record<string, string> = {
  macos: 'macOS',
  ios: 'iOS',
  linux: 'Linux',
  windows: 'Windows',
  android: 'Android',
  web: 'Web',
  docker: 'Docker',
  'self-hosted': 'Self-hosted',
  cli: 'CLI',
  api: 'API',
  'browser-extension': 'Browser extension',
};

export const PRICING_LABEL: Record<string, string> = {
  open_source: 'open source licence',
  free: 'free',
  freemium: 'freemium',
  paid: 'paid',
  free_trial: 'free trial',
  contact_sales: 'contact sales',
  unknown: 'pricing unknown',
};

export const STATUS_LABEL: Record<string, { label: string; tone: 'verified' | 'submitted' | 'archived' }> = {
  verified: { label: 'Verified', tone: 'verified' },
  maintainer_submitted: { label: 'Maintainer-submitted', tone: 'submitted' },
  stale: { label: 'Stale', tone: 'submitted' },
  unverified: { label: 'Unverified', tone: 'archived' },
};

export function human(value: string): string {
  return String(value).replace(/_/g, ' ');
}

export function yn(v: boolean | null | undefined): string {
  if (v === true) return 'yes';
  if (v === false) return 'no';
  return 'unknown';
}

export function humanList(values: string[] | null | undefined): string {
  if (!values || values.length === 0) return '';
  return values.map((v) => PLATFORM_NAMES[v] ?? human(v).charAt(0).toUpperCase() + human(v).slice(1)).join(', ');
}

export function pricingLabel(model: string): string {
  return PRICING_LABEL[model] ?? human(model);
}

export function pricingFact(t: Tool): string {
  const model = t.pricing.model;
  if (model === 'open_source') return 'Open source licence — price not recorded';
  if (model === 'free') return 'Free';
  return human(model);
}

export function flagsLine(t: Tool): string[] {
  const bits = [pricingLabel(t.pricing.model)];
  if (t.self_hosted) bits.push('self-hosted');
  if (t.no_signup) bits.push('no signup');
  if (t.integrations?.cli) bits.push('CLI');
  if (t.integrations?.api) bits.push('API');
  if (t.integrations?.mcp) bits.push('MCP');
  if (t.status === 'unmaintained') bits.push('archived');
  return bits;
}

export function compareValue(t: Tool, a: string): string {
  switch (a) {
    case 'pricing_model':
      return t.pricing.model === 'open_source' ? 'open source licence' : human(t.pricing.model);
    case 'last_checked':
      return t.verification.last_checked || '—';
    case 'has_api':
      return yn(t.integrations?.api);
    case 'has_cli':
      return yn(t.integrations?.cli);
    case 'has_mcp':
      return yn(t.integrations?.mcp);
    case 'local_processing':
      return yn(t.privacy?.local_processing);
    case 'self_hosted':
      return yn(t.self_hosted);
    case 'no_signup':
      return yn(t.no_signup);
    case 'offline_support':
      return yn(t.offline_support);
    case 'open_source':
      return yn(t.open_source);
    default:
      return String((t as unknown as Record<string, unknown>)[a] ?? '—');
  }
}

export const COMPARE_LABELS: Record<string, string> = {
  license: 'Licence',
  pricing_model: 'Pricing',
  self_hosted: 'Self-hosted',
  no_signup: 'No signup',
  has_api: 'API',
  has_cli: 'CLI',
  has_mcp: 'MCP',
  last_checked: 'Checked',
  open_source: 'Open source',
  offline_support: 'Offline',
  local_processing: 'Local processing',
};

export function tidyNotes(notes: string | null | undefined): string {
  return (notes || '')
    .replace(/site 200/g, 'official site responded HTTP 200')
    .replace(/(\d{4,}) stars/g, (_m, n: string) => `${Number(n).toLocaleString('en-US')} stars`);
}

export function stripProtocol(url: string): string {
  return url.replace(/^https?:\/\//, '');
}
