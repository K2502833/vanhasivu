import { API_BASE, DEFAULT_CONDITIONS } from './config';
import type { Book, CustomerInfo, ItemsResponse } from './types';

export class ApiError extends Error {
  status: number;
  retryAfter: number | null;

  constructor(status: number, wait: number | null) {
    super(`HTTP ${status}`);
    this.status = status;
    this.retryAfter = wait;
  }
}

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });

  if (!res.ok) {
    const rawWait = Number(res.headers.get('Retry-After'));
    const wait = Number.isFinite(rawWait) && rawWait > 0 ? rawWait : null;
    throw new ApiError(res.status, wait);
  }

  return (await res.json()) as T;
}

export async function getConditionWords(
  customer: number,
  signal?: AbortSignal,
): Promise<Record<string, string>> {
  const url = new URL(`${API_BASE}/customer`);
  url.searchParams.set('customer', String(customer));
  const data = await getJson<CustomerInfo>(url.toString(), signal);
  if (data && data.conditions && typeof data.conditions === 'object') {
    return data.conditions;
  }
  return DEFAULT_CONDITIONS;
}

export async function getBooksPage(
  customer: number,
  options: {
    q?: string;
    sort?: string;
    cursor?: string;
    limit?: number;
    signal?: AbortSignal;
  } = {},
): Promise<{ items: Book[]; total: number; next: string | null }> {
  const url = new URL(`${API_BASE}/items`);
  url.searchParams.set('customer', String(customer));
  url.searchParams.set('limit', String(options.limit ?? 20));
  if (options.q?.trim()) url.searchParams.set('q', options.q.trim());
  if (options.sort) url.searchParams.set('sort', options.sort);
  if (options.cursor) url.searchParams.set('cursor', options.cursor);

  const data = await getJson<ItemsResponse | Book[]>(url.toString(), options.signal);
  const items = Array.isArray(data) ? data : Array.isArray(data.items) ? data.items : [];
  const total = !Array.isArray(data) && typeof data.total === 'number' ? data.total : items.length;
  const next = !Array.isArray(data) && data.next ? data.next : null;

  return { items, total, next };
}

export async function getAllBooks(
  customer: number,
  signal?: AbortSignal,
): Promise<Book[]> {
  const all: Book[] = [];
  let cursor: string | undefined = undefined;

  do {
    const page = await getBooksPage(customer, { cursor, limit: 100, signal });
    all.push(...page.items);
    cursor = page.next ?? undefined;
  } while (cursor);

  return all;
}

export function formatCondition(
  condValue: number | string | null | undefined,
  conditions: Record<string, string> = DEFAULT_CONDITIONS,
): string {
  if (condValue === null || condValue === undefined || condValue === '') {
    return 'Condition not listed';
  }
  const word = conditions[String(condValue)];
  return word ? `Condition: ${word}` : `Condition: ${condValue}`;
}

export function formatPrice(priceValue: number | null | undefined): string {
  if (typeof priceValue === 'number' && Number.isFinite(priceValue)) {
    return `${priceValue.toFixed(2)} €`;
  }
  return 'Price on request';
}
