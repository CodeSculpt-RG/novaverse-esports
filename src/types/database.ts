export type EventRecord = {
  id: string;
  title: string;
  slug: string;
  game: string;
  status: "upcoming" | "live" | "completed" | "cancelled";
  prize_pool: string | null;
  total_slots: string | null;
  event_date: string | null;
  event_type: string | null;
  description: string | null;
  note: string | null;
  image_url: string | null;
  registration_url: string | null;
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type BlogRecord = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  cover_image_url: string | null;
  category: string | null;
  author: string | null;
  is_featured: boolean;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type PartnerRecord = {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  website_url: string | null;
  description: string | null;
  category: string | null;
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type ServiceRecord = {
  id: string;
  title: string;
  slug: string;
  short_description: string | null;
  full_description: string | null;
  included_items: string[];
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type TeamMemberRecord = {
  id: string;
  name: string;
  role: string;
  bio: string | null;
  image_url: string | null;
  expertise: string[];
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type SiteSettingRecord = {
  id: string;
  key: string;
  value: string | null;
  created_at: string;
  updated_at: string;
};
