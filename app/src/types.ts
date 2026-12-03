export type Book = {
  id: string | number;
  title?: string;
  author?: string;
  year?: number | string | null;
  condition?: number | string | null;
  price?: number | null;
  subjects?: string[];
  description?: string;
};

export type ItemsResponse = {
  items: Book[];
  total?: number;
  next?: string | null;
};

export type CustomerInfo = {
  conditions?: Record<string, string>;
};

export type LoadStatus = 'loading' | 'error' | 'ready';
