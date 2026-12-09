import { createContext } from 'react';
import type { BlogPost } from '../types/BlogPost/blogPost';

export type BlogSnapshot = Record<string, BlogPost>;
export const BlogSnapshotContext = createContext<BlogSnapshot>({});
export const blogPostQuery = `*[_type == "blogPost" && slug.current == $slug][0]{
  _id, title, author, publishedAt, category, excerpt, content, "slug": slug.current
}`;
