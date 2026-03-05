export interface Url {
  id: number;
  slug: string;
  original_url: string;
  created_at: Date;
}

export interface UrlStats {
  slug: string;
  original_url: string;
  created_at: Date;
  click_count: number;
}
