import "server-only";
import { EVENTS, SERVICES, TEAM_MEMBERS, SOCIAL_LINKS, BLOGS_FALLBACK } from "@/lib/constants";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { EDITORIAL_STORIES } from "@/lib/editorial";
import { isArticleIndexable } from "@/lib/seo";

export async function getEvents({ publishedOnly = false, featuredOnly = false, take, useAdmin = false }: { publishedOnly?: boolean; featuredOnly?: boolean; take?: number; useAdmin?: boolean } = {}) {
  try {
    const supabase = useAdmin ? createSupabaseAdminClient() : await createServerSupabaseClient();
    let query = supabase.from("events").select("*").order("created_at", { ascending: false });

    if (publishedOnly) query = query.eq("is_published", true);
    if (featuredOnly) query = query.eq("is_featured", true);
    if (take) query = query.limit(take);

    const { data, error } = await query;
    if (error) throw error;
    
    // Map camelCase fields
    return (data || []).map(event => ({
      ...event,
      prizePool: event.prize_pool,
      totalSlots: event.total_slots,
      eventDate: event.event_date ? new Date(event.event_date) : null,
      eventType: event.event_type,
      imageUrl: event.image_url,
      registrationUrl: event.registration_url,
      isFeatured: event.is_featured,
      isPublished: event.is_published,
      createdAt: new Date(event.created_at),
      updatedAt: new Date(event.updated_at),
    }));
  } catch {
    return EVENTS.map(e => ({
      id: e.title, slug: e.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""),
      title: e.title, game: e.game, status: e.status.toLowerCase(), prizePool: e.prizePool, totalSlots: e.slots,
      eventDate: null, eventType: e.type, description: "", note: e.note ?? "", imageUrl: "", registrationUrl: "",
      isFeatured: false, isPublished: true, createdAt: new Date(0), updatedAt: new Date(0)
    })).slice(0, take);
  }
}

export async function getBlogs({ publishedOnly = false, featuredOnly = false, take, useAdmin = false }: { publishedOnly?: boolean; featuredOnly?: boolean; take?: number; useAdmin?: boolean } = {}) {
  try {
    const supabase = useAdmin ? createSupabaseAdminClient() : await createServerSupabaseClient();
    let query = supabase.from("blogs").select("*").order("created_at", { ascending: false });

    if (publishedOnly) query = query.eq("is_published", true);
    if (featuredOnly) query = query.eq("is_featured", true);
    if (take) query = query.limit(take);

    const { data, error } = await query;
    if (error) throw error;
    
    const databaseBlogs = (data || []).map(blog => ({
      ...blog,
      coverImageUrl: blog.cover_image_url,
      isFeatured: blog.is_featured,
      isPublished: blog.is_published,
      publishedAt: blog.published_at ? new Date(blog.published_at) : null,
      createdAt: new Date(blog.created_at),
      updatedAt: new Date(blog.updated_at),
    }));
    let combined = [...databaseBlogs, ...EDITORIAL_STORIES].filter((blog, index, list) => list.findIndex(item => item.slug === blog.slug) === index);
    if (featuredOnly) combined = combined.filter(blog => blog.isFeatured);
    if (publishedOnly) combined = combined.filter(blog => blog.isPublished && isArticleIndexable(blog.content));
    return combined.slice(0, take);
  } catch {
    let fallback = [...BLOGS_FALLBACK, ...EDITORIAL_STORIES];
    if (featuredOnly) fallback = fallback.filter(b => b.isFeatured);
    if (publishedOnly) fallback = fallback.filter(b => b.isPublished && isArticleIndexable(b.content));
    return fallback.slice(0, take);
  }
}

export async function getBlogBySlug(slug: string) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase.from("blogs").select("*").eq("slug", slug).eq("is_published", true).single();
    
    if (error || !data) {
      const fallback = [...BLOGS_FALLBACK, ...EDITORIAL_STORIES].find(b => b.slug === slug && b.isPublished);
      return fallback || null;
    }
    
    return {
      ...data,
      coverImageUrl: data.cover_image_url,
      isFeatured: data.is_featured,
      isPublished: data.is_published,
      publishedAt: data.published_at ? new Date(data.published_at) : null,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at),
    };
  } catch {
    const fallback = [...BLOGS_FALLBACK, ...EDITORIAL_STORIES].find(b => b.slug === slug && b.isPublished);
    return fallback || null;
  }
}

export async function getPartners({ publishedOnly = false, featuredOnly = false, take, useAdmin = false }: { publishedOnly?: boolean; featuredOnly?: boolean; take?: number; useAdmin?: boolean } = {}) {
  try {
    const supabase = useAdmin ? createSupabaseAdminClient() : await createServerSupabaseClient();
    let query = supabase.from("partners").select("*").order("created_at", { ascending: false });

    if (publishedOnly) query = query.eq("is_published", true);
    if (featuredOnly) query = query.eq("is_featured", true);
    if (take) query = query.limit(take);

    const { data, error } = await query;
    if (error) throw error;
    
    return (data || []).map(partner => ({
      ...partner,
      logoUrl: partner.logo_url,
      websiteUrl: partner.website_url,
      isFeatured: partner.is_featured,
      isPublished: partner.is_published,
      createdAt: new Date(partner.created_at),
      updatedAt: new Date(partner.updated_at),
    }));
  } catch {
    return [];
  }
}

export async function getServices({ publishedOnly = false, take, useAdmin = false }: { publishedOnly?: boolean; take?: number; useAdmin?: boolean } = {}) {
  try {
    const supabase = useAdmin ? createSupabaseAdminClient() : await createServerSupabaseClient();
    let query = supabase.from("services").select("*").order("display_order", { ascending: true });

    if (publishedOnly) query = query.eq("is_published", true);
    if (take) query = query.limit(take);

    const { data, error } = await query;
    if (error) throw error;
    
    return (data || []).map(service => ({
      ...service,
      shortDescription: service.short_description,
      fullDescription: service.full_description,
      includedItems: (service.included_items || []) as string[],
      order: service.display_order,
      isPublished: service.is_published,
      createdAt: new Date(service.created_at),
      updatedAt: new Date(service.updated_at),
    }));
  } catch {
    return SERVICES.map((service, index) => ({
      id: service.title, title: service.title, slug: service.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""),
      shortDescription: service.description, fullDescription: service.description, includedItems: service.included, order: index,
      isPublished: true, createdAt: new Date(0), updatedAt: new Date(0)
    })).slice(0, take);
  }
}

export async function getTeamMembers({ publishedOnly = false, useAdmin = false }: { publishedOnly?: boolean; useAdmin?: boolean } = {}) {
  try {
    const supabase = useAdmin ? createSupabaseAdminClient() : await createServerSupabaseClient();
    let query = supabase.from("team_members").select("*").order("display_order", { ascending: true });
    if (publishedOnly) query = query.eq("is_published", true);

    const { data, error } = await query;
    if (error) throw error;
    
    return (data || []).map(member => ({
      ...member,
      imageUrl: member.image_url,
      expertise: (member.expertise || []) as string[],
      order: member.display_order,
      isPublished: member.is_published,
      createdAt: new Date(member.created_at),
      updatedAt: new Date(member.updated_at),
    }));
  } catch {
    return TEAM_MEMBERS.map((member, index) => ({
      id: member.name, name: member.name, role: member.role, bio: member.desc, imageUrl: "", expertise: member.tags,
      order: index, isPublished: true, createdAt: new Date(0), updatedAt: new Date(0)
    }));
  }
}

export async function getSettings() {
  const fallback = {
    discord: SOCIAL_LINKS.DISCORD, instagram: SOCIAL_LINKS.INSTAGRAM, youtube: SOCIAL_LINKS.YOUTUBE, linkedin: SOCIAL_LINKS.LINKEDIN,
    whatsapp: SOCIAL_LINKS.WHATSAPP, contactEmail: "contact@novaverseesports.in", heroHeadline: "Compete. Dominate. Evolve.",
    heroSubheadline: "NovaVerse runs elite tournaments, builds champion teams, and defines the future of Indian esports.",
  };

  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase.from("site_settings").select("*");
    if (error) throw error;

    return (data || []).reduce<Record<string, string>>((acc, item) => {
      acc[item.key] = item.value || "";
      return acc;
    }, fallback);
  } catch {
    return fallback;
  }
}
