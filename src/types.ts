export type PageKey = 'home' | 'articles' | 'publications' | 'media' | 'contact';

export interface Article {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
  image: string;
  excerpt: string;
  body: string;
}

export interface Publication {
  id: string;
  title: string;
  issue: string;
  pages: string;
  cover: string;
  summary: string;
  driveDownloadUrl: string;
}

export interface EventItem {
  id: string;
  title: string;
  type: string;
  date: string;
  location: string;
  image: string;
  description: string;
}

export interface ArticleCategory {
  key: string;
  label: string;
}
