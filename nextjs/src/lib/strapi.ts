const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

export interface StrapiResponse<T> {
  data: T;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiImage {
  id: number;
  url: string;
  alternativeText?: string;
  width?: number;
  height?: number;
}

export interface Global {
  id: number;
  documentId: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  oab?: string;
  schedule?: string;
  googleMapsEmbed?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
}

export interface Home {
  id: number;
  documentId: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage?: { url: string };
  presentationTitle?: string;
  presentationText?: string;
  ctaTitle?: string;
  ctaText?: string;
}

export interface About {
  id: number;
  documentId: string;
  photo?: { url: string };
  biography: string;
  formation?: string;
  experience?: string;
  oab?: string;
  specializations?: string;
  mission?: string;
  vision?: string;
  values?: string;
  approach?: string;
  whyFamilyLaw?: string;
}

export interface Area {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  shortDescription?: string;
  description: string;
  servicesList?: string;
  whenToSeek?: string;
  benefits?: string;
  icon?: { url: string };
  image?: { url: string };
  order?: number;
}

export interface Differential {
  id: number;
  documentId: string;
  title: string;
  description?: string;
  icon?: string;
  order?: number;
}

export interface Category {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  description?: string;
}

export interface Article {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  coverImage?: { url: string };
  category?: Category;
  author?: string;
  readingTime?: number;
  publishedAt?: string;
  createdAt: string;
}

export function getStrapiMediaUrl(
  url: string | undefined | { url?: string }
): string {
  if (!url) return "";
  const urlStr = typeof url === "string" ? url : url?.url;
  if (!urlStr) return "";
  if (urlStr.startsWith("http")) return urlStr;
  return `${STRAPI_URL}${urlStr}`;
}

export async function fetchAPI<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${STRAPI_URL}/api${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Strapi API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function getGlobal(): Promise<Global | null> {
  try {
    const res = await fetchAPI<StrapiResponse<Global>>("/global");
    return res.data ?? null;
  } catch {
    return null;
  }
}

export async function getHome(): Promise<Home | null> {
  try {
    const res = await fetchAPI<StrapiResponse<Home>>("/home");
    return res.data ?? null;
  } catch {
    return null;
  }
}

export async function getAbout(): Promise<About | null> {
  try {
    const res = await fetchAPI<StrapiResponse<About>>("/about");
    return res.data ?? null;
  } catch {
    return null;
  }
}

export async function getAreas(): Promise<Area[]> {
  try {
    const res = await fetchAPI<StrapiResponse<Area[]>>(
      "/areas?sort=order:asc&pagination[pageSize]=10"
    );
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function getAreaBySlug(slug: string): Promise<Area | null> {
  try {
    const res = await fetchAPI<StrapiResponse<Area[]>>(
      `/areas?filters[slug][$eq]=${slug}`
    );
    const areas = Array.isArray(res.data) ? res.data : [];
    return areas[0] ?? null;
  } catch {
    return null;
  }
}

export async function getDifferentials(): Promise<Differential[]> {
  try {
    const res = await fetchAPI<StrapiResponse<Differential[]>>(
      "/differentials?sort=order:asc&pagination[pageSize]=10"
    );
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function getArticles(params?: {
  page?: number;
  pageSize?: number;
}): Promise<{ articles: Article[]; pagination: { page: number; pageCount: number; total: number } }> {
  try {
    const page = params?.page ?? 1;
    const pageSize = params?.pageSize ?? 9;
    const res = await fetchAPI<StrapiResponse<Article[]>>(
      `/articles?sort=publishedAt:desc&pagination[page]=${page}&pagination[pageSize]=${pageSize}&populate=*`
    );
    const articles = Array.isArray(res.data) ? res.data : [];
    const pagination = res.meta?.pagination ?? {
      page: 1,
      pageCount: 1,
      total: articles.length,
    };
    return { articles, pagination };
  } catch {
    return { articles: [], pagination: { page: 1, pageCount: 1, total: 0 } };
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  try {
    const res = await fetchAPI<StrapiResponse<Article[]>>(
      `/articles?filters[slug][$eq]=${slug}&populate=*`
    );
    const articles = Array.isArray(res.data) ? res.data : [];
    return articles[0] ?? null;
  } catch {
    return null;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const res = await fetchAPI<StrapiResponse<Category[]>>("/categories");
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}
