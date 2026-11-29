export interface User {
  id: number;
  username: string;
  email: string;
  is_staff: boolean;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  username: string;
  password: string;
}

export interface Wiki {
  id: number;
  owner: number;
  owner_username: string;
  title: string;
  slug: string;
  description: string;
  primary_color: string;
  secondary_color: string;
  background_color: string;
  text_color: string;
  logo: string | null;
  banner: string | null;
  articles_count: number;
  pending_proposals_count: number;
  created_at: string;
  updated_at: string;
}

export interface WikiPayload {
  title: string;
  description?: string;
  primary_color?: string;
  secondary_color?: string;
  background_color?: string;
  text_color?: string;
  logo?: File | null;
  banner?: File | null;
}

export interface Article {
  id: number;
  wiki: number;
  wiki_slug: string;
  wiki_title: string;
  author: number | null;
  author_username: string | null;
  title: string;
  slug: string;
  content: string;
  rendered_html: string;
  is_home: boolean;
  created_at: string;
  updated_at: string;
}

export interface ArticlePayload {
  wiki: number;
  title: string;
  content: string;
  is_home?: boolean;
}

export interface ArticleImage {
  id: number;
  wiki: number;
  article: number | null;
  uploaded_by: number | null;
  uploaded_by_username: string | null;
  image: string;
  caption: string;
  markdown_snippet: string;
  uploaded_at: string;
}

export type DiffLineType = 'meta' | 'add' | 'remove' | 'context';

export interface DiffLine {
  type: DiffLineType;
  text: string;
}

export type ProposalStatus = 'pending' | 'approved' | 'rejected';

export interface ChangeProposal {
  id: number;
  article: number;
  article_title: string;
  wiki_slug: string;
  proposed_by: number | null;
  guest_name: string;
  contributor_label: string;
  proposed_title: string;
  proposed_content: string;
  proposed_html: string;
  summary: string;
  status: ProposalStatus;
  title_changed: boolean;
  diff: DiffLine[];
  reviewed_by: number | null;
  reviewed_by_username: string | null;
  review_note: string;
  reviewed_at: string | null;
  created_at: string;
}

export interface ProposalCreatePayload {
  article: number;
  guest_name?: string;
  proposed_title: string;
  proposed_content: string;
  summary: string;
}

export interface SearchResponse {
  query: string;
  wikis: Wiki[];
  articles: Article[];
}

export interface WikiShellData {
  wiki: Wiki;
  articles: Article[];
}