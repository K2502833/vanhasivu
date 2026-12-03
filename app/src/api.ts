import { API_BASE, DEFAULT_CONDITIONS } from './config';
import type { Book, CustomerInfo, ItemsResponse } from './types';

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchJsonWithRetry<T>(
  url: string,
  signal?: AbortSignal,
  maxRetries = 3,
): Promise<T> {
  for (let attempt = 1; attempt <= maxRetries; attempt += 1) {
    const res = await fetch(url, { signal });

    if (res.status === 429) {
      if (attempt === maxRetries) {
        throw new Error('The catalogue server is very busy right now. Please try again shortly.');
      }
      const retryHeader = Number(res.headers.get('Retry-After'));
      const waitSeconds = Number.isFinite(retryHeader) && retryHeader > 0 ? retryHeader : 3;
      await sleep(waitSeconds * 1000);
      continue;
    }

    if (!res.ok) {
      throw new Error(`Could not load books (server responded with ${res.status}).`);
    }

    return (await res.json()) as T;
  }

  throw new Error('Could not load books.');
}

export async function getConditionWords(
  customer: number,
  signal?: AbortSignal,
): Promise<Record<string, string>> {
  try {
    const url = new URL(`${API_BASE}/customer`);
    url.searchParams.set('customer', String(customer));
    const data = await fetchJsonWithRetry<CustomerInfo>(url.toString(), signal, 2);
    if (data && data.conditions && typeof data.conditions === 'object') {
      return data.conditions;
    }
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') throw error;
  }
  return DEFAULT_CONDITIONS;
}

export async function getBooks(
  customer: number,
  options: {
    q?: string;
    sort?: string;
    cursor?: string | null;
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

  const data = await fetchJsonWithRetry<ItemsResponse | Book[]>(url.toString(), options.signal);
  const items = Array.isArray(data) ? data : Array.isArray(data.items) ? data.items : [];
  const total = !Array.isArray(data) && typeof data.total === 'number' ? data.total : items.length;
  const next = !Array.isArray(data) && data.next ? data.next : null;

  return { items, total, next };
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
