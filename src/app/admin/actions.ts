"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { blogSchema, eventSchema, partnerSchema, serviceSchema, slugify } from "@/lib/validations/content";

type ActionState = {
  ok: boolean;
  message: string;
  errors?: Record<string, string[] | undefined>;
};

function checkSupabaseConfig(): ActionState | null {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return {
      ok: false,
      message: "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY.",
    };
  }
  return null;
}

function boolValue(formData: FormData, key: string) {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

function formText(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function includedItems(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

export async function saveEvent(id: string | null, _state: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const configError = checkSupabaseConfig();
  if (configError) return configError;
  
  const supabase = createSupabaseAdminClient();

  const parsed = eventSchema.safeParse({
    title: formText(formData, "title"),
    slug: formText(formData, "slug") || slugify(formText(formData, "title")),
    game: formText(formData, "game"),
    status: formText(formData, "status"),
    prizePool: formText(formData, "prizePool"),
    totalSlots: formText(formData, "totalSlots"),
    eventDate: formText(formData, "eventDate"),
    eventType: formText(formData, "eventType"),
    description: formText(formData, "description"),
    note: formText(formData, "note"),
    imageUrl: formText(formData, "imageUrl"),
    registrationUrl: formText(formData, "registrationUrl"),
    isFeatured: boolValue(formData, "isFeatured"),
    isPublished: boolValue(formData, "isPublished"),
  });

  if (!parsed.success) {
    return { ok: false, message: "Please fix the highlighted fields.", errors: parsed.error.flatten().fieldErrors };
  }

  const data = {
    title: parsed.data.title,
    slug: parsed.data.slug,
    game: parsed.data.game,
    status: parsed.data.status,
    prize_pool: parsed.data.prizePool,
    total_slots: parsed.data.totalSlots,
    event_date: parsed.data.eventDate ? new Date(parsed.data.eventDate).toISOString() : null,
    event_type: parsed.data.eventType,
    description: parsed.data.description,
    note: parsed.data.note,
    image_url: parsed.data.imageUrl || null,
    registration_url: parsed.data.registrationUrl || null,
    is_featured: parsed.data.isFeatured,
    is_published: parsed.data.isPublished,
  };

  if (id) {
    const { error } = await supabase.from("events").update(data).eq("id", id);
    if (error) return { ok: false, message: error.message };
  } else {
    const { error } = await supabase.from("events").insert(data);
    if (error) return { ok: false, message: error.message };
  }

  revalidatePath("/");
  revalidatePath("/events");
  redirect("/admin/events");
}

export async function deleteEvent(id: string) {
  await requireAdmin();
  const supabase = createSupabaseAdminClient();
  await supabase.from("events").delete().eq("id", id);
  revalidatePath("/");
  revalidatePath("/events");
  redirect("/admin/events");
}

export async function saveBlog(id: string | null, _state: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const configError = checkSupabaseConfig();
  if (configError) return configError;
  
  const supabase = createSupabaseAdminClient();

  const parsed = blogSchema.safeParse({
    title: formText(formData, "title"),
    slug: formText(formData, "slug") || slugify(formText(formData, "title")),
    excerpt: formText(formData, "excerpt"),
    content: formText(formData, "content"),
    coverImageUrl: formText(formData, "coverImageUrl"),
    category: formText(formData, "category"),
    author: formText(formData, "author"),
    isFeatured: boolValue(formData, "isFeatured"),
    isPublished: boolValue(formData, "isPublished"),
  });

  if (!parsed.success) {
    return { ok: false, message: "Please fix the highlighted fields.", errors: parsed.error.flatten().fieldErrors };
  }

  let publishedAt = parsed.data.isPublished ? new Date().toISOString() : null;
  if (id) {
    const { data: previous, error } = await supabase.from("blogs").select("published_at").eq("id", id).single();
    if (error) return { ok: false, message: error.message };
    publishedAt = previous.published_at ?? publishedAt;
  }

  const data = {
    title: parsed.data.title,
    slug: parsed.data.slug,
    excerpt: parsed.data.excerpt,
    content: parsed.data.content,
    cover_image_url: parsed.data.coverImageUrl || null,
    category: parsed.data.category,
    author: parsed.data.author,
    is_featured: parsed.data.isFeatured,
    is_published: parsed.data.isPublished,
    published_at: publishedAt,
  };

  if (id) {
    const { error } = await supabase.from("blogs").update(data).eq("id", id);
    if (error) return { ok: false, message: error.message };
  } else {
    const { error } = await supabase.from("blogs").insert(data);
    if (error) return { ok: false, message: error.message };
  }

  revalidatePath("/");
  revalidatePath("/blogs");
  redirect("/admin/blogs");
}

export async function deleteBlog(id: string) {
  await requireAdmin();
  const supabase = createSupabaseAdminClient();
  const { error } = await supabase.from("blogs").delete().eq("id", id);
  if (error) throw new Error("The blog post could not be deleted.");
  revalidatePath("/");
  revalidatePath("/blogs");
  redirect("/admin/blogs");
}

export async function savePartner(id: string | null, _state: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const configError = checkSupabaseConfig();
  if (configError) return configError;
  
  const supabase = createSupabaseAdminClient();

  const parsed = partnerSchema.safeParse({
    name: formText(formData, "name"),
    slug: formText(formData, "slug") || slugify(formText(formData, "name")),
    logoUrl: formText(formData, "logoUrl"),
    websiteUrl: formText(formData, "websiteUrl"),
    description: formText(formData, "description"),
    category: formText(formData, "category"),
    isFeatured: boolValue(formData, "isFeatured"),
    isPublished: boolValue(formData, "isPublished"),
  });

  if (!parsed.success) {
    return { ok: false, message: "Please fix the highlighted fields.", errors: parsed.error.flatten().fieldErrors };
  }

  const data = {
    name: parsed.data.name,
    slug: parsed.data.slug,
    logo_url: parsed.data.logoUrl || null,
    website_url: parsed.data.websiteUrl || null,
    description: parsed.data.description,
    category: parsed.data.category,
    is_featured: parsed.data.isFeatured,
    is_published: parsed.data.isPublished,
  };

  if (id) {
    const { error } = await supabase.from("partners").update(data).eq("id", id);
    if (error) return { ok: false, message: error.message };
  } else {
    const { error } = await supabase.from("partners").insert(data);
    if (error) return { ok: false, message: error.message };
  }

  revalidatePath("/");
  revalidatePath("/partners");
  redirect("/admin/partners");
}

export async function deletePartner(id: string) {
  await requireAdmin();
  const supabase = createSupabaseAdminClient();
  await supabase.from("partners").delete().eq("id", id);
  revalidatePath("/");
  revalidatePath("/partners");
  redirect("/admin/partners");
}

export async function saveService(id: string | null, _state: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const configError = checkSupabaseConfig();
  if (configError) return configError;
  
  const supabase = createSupabaseAdminClient();

  const parsed = serviceSchema.safeParse({
    title: formText(formData, "title"),
    slug: formText(formData, "slug") || slugify(formText(formData, "title")),
    shortDescription: formText(formData, "shortDescription"),
    fullDescription: formText(formData, "fullDescription"),
    includedItems: formText(formData, "includedItems"),
    order: formText(formData, "order"),
    isPublished: boolValue(formData, "isPublished"),
  });

  if (!parsed.success) {
    return { ok: false, message: "Please fix the highlighted fields.", errors: parsed.error.flatten().fieldErrors };
  }

  const data = {
    title: parsed.data.title,
    slug: parsed.data.slug,
    short_description: parsed.data.shortDescription,
    full_description: parsed.data.fullDescription,
    included_items: includedItems(parsed.data.includedItems ?? ""),
    display_order: parsed.data.order,
    is_published: parsed.data.isPublished,
  };

  if (id) {
    const { error } = await supabase.from("services").update(data).eq("id", id);
    if (error) return { ok: false, message: error.message };
  } else {
    const { error } = await supabase.from("services").insert(data);
    if (error) return { ok: false, message: error.message };
  }

  revalidatePath("/");
  revalidatePath("/services");
  redirect("/admin/services");
}

export async function saveSettings(_state: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const configError = checkSupabaseConfig();
  if (configError) return configError;
  
  const supabase = createSupabaseAdminClient();

  const keys = [
    "discord",
    "instagram",
    "youtube",
    "linkedin",
    "whatsapp",
    "contactEmail",
    "heroHeadline",
    "heroSubheadline",
    "homepageAnnouncement",
    "seoTitle",
    "seoDescription",
  ];

  for (const key of keys) {
    const value = formText(formData, key);
    const { error } = await supabase.from("site_settings").upsert({ key, value }, { onConflict: "key" });
    if (error) return { ok: false, message: error.message };
  }

  revalidatePath("/");
  revalidatePath("/contact");
  return { ok: true, message: "Settings saved." };
}
