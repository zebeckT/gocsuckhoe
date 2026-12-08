import { PRODUCTS } from '@/data/products';
import { MEDIA_POSTS } from '@/data/media';
import { JOB_POSTINGS } from '@/data/careers';
import { JobPosting, MediaPost, Product } from '@/types';

export function normalizeVietnamese(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface SearchResults {
  query: string;
  products: Product[];
  posts: MediaPost[];
  jobs: JobPosting[];
  total: number;
}

export function searchSiteContent(rawQuery: string): SearchResults {
  const query = rawQuery.trim();
  if (!query) {
    return { query: '', products: [], posts: [], jobs: [], total: 0 };
  }

  const normQuery = normalizeVietnamese(query);
  if (!normQuery) {
    return { query, products: [], posts: [], jobs: [], total: 0 };
  }

  const products = PRODUCTS.filter((p) => {
    const haystack = normalizeVietnamese(
      `${p.fullTitle} ${p.prefix} ${p.name} ${p.categoryName} ${p.shortDesc}`
    );
    return haystack.includes(normQuery);
  });

  const posts = MEDIA_POSTS.filter((post) => {
    const haystack = normalizeVietnamese(
      `${post.title} ${post.categoryName} ${post.excerpt} ${post.content.join(' ')}`
    );
    return haystack.includes(normQuery);
  });

  const jobs = JOB_POSTINGS.filter((job) => {
    const haystack = normalizeVietnamese(
      `${job.title} ${job.department} ${job.location} ${job.description.join(' ')}`
    );
    return haystack.includes(normQuery);
  });

  return {
    query,
    products,
    posts,
    jobs,
    total: products.length + posts.length + jobs.length,
  };
}
