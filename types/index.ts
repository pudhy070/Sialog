export interface Post {
  id: number;
  title: string;
  content: string; // Markdown content
  summary: string;
  createdAt: string;
  slug: string;
  isVisible: boolean;
}