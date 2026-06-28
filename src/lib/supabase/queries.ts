import { createServerSupabaseClient } from "./server";

export async function getPublishedEvents() {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("is_published", true)
      .order("event_date", { ascending: false });

    if (error) {
      console.error("getPublishedEvents error:", error.message);
      return [];
    }
    return data ?? [];
  } catch (error) {
    console.error("getPublishedEvents failed:", error);
    return [];
  }
}

export async function getFeaturedEvents() {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("is_published", true)
      .eq("is_featured", true)
      .order("event_date", { ascending: false })
      .limit(3);

    if (error) return [];
    return data ?? [];
  } catch {
    return [];
  }
}

export async function getPublishedBlogs() {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("is_published", true)
      .order("published_at", { ascending: false });

    if (error) return [];
    return data ?? [];
  } catch {
    return [];
  }
}

export async function getFeaturedBlogs() {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("is_published", true)
      .eq("is_featured", true)
      .order("published_at", { ascending: false })
      .limit(3);

    if (error) return [];
    return data ?? [];
  } catch {
    return [];
  }
}

export async function getPublishedPartners() {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("partners")
      .select("*")
      .eq("is_published", true)
      .order("created_at", { ascending: false });

    if (error) return [];
    return data ?? [];
  } catch {
    return [];
  }
}

export async function getFeaturedPartners() {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("partners")
      .select("*")
      .eq("is_published", true)
      .eq("is_featured", true)
      .order("created_at", { ascending: false })
      .limit(3);

    if (error) return [];
    return data ?? [];
  } catch {
    return [];
  }
}

export async function getPublishedServices() {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });

    if (error) return [];
    return data ?? [];
  } catch {
    return [];
  }
}

export async function getPublishedTeamMembers() {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("team_members")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });

    if (error) return [];
    return data ?? [];
  } catch {
    return [];
  }
}

export async function getSiteSettings() {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase.from("site_settings").select("*");
    if (error) return [];
    return data ?? [];
  } catch {
    return [];
  }
}
