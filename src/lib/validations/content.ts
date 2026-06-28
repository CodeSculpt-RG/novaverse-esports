import { z } from "zod";

export const slugSchema = z
  .string()
  .min(2, "Slug must be at least 2 characters.")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens only.");

export const eventSchema = z.object({
  title: z.string().min(2, "Title is required."),
  slug: slugSchema,
  game: z.string().min(2, "Game is required."),
  status: z.enum(["upcoming", "live", "completed", "cancelled"]),
  prizePool: z.string().optional(),
  totalSlots: z.string().optional(),
  eventDate: z.string().optional(),
  eventType: z.string().optional(),
  description: z.string().optional(),
  note: z.string().optional(),
  imageUrl: z.string().url("Use a valid image URL.").or(z.literal("")).optional(),
  registrationUrl: z.string().url("Use a valid registration URL.").or(z.literal("")).optional(),
  isFeatured: z.boolean(),
  isPublished: z.boolean(),
});

export const blogSchema = z.object({
  title: z.string().min(2, "Title is required."),
  slug: slugSchema,
  excerpt: z.string().optional(),
  content: z.string().optional(),
  coverImageUrl: z.string().url("Use a valid cover image URL.").or(z.literal("")).optional(),
  category: z.string().optional(),
  author: z.string().optional(),
  isFeatured: z.boolean(),
  isPublished: z.boolean(),
});

export const partnerSchema = z.object({
  name: z.string().min(2, "Name is required."),
  slug: slugSchema,
  logoUrl: z.string().url("Use a valid logo URL.").or(z.literal("")).optional(),
  websiteUrl: z.string().url("Use a valid website URL.").or(z.literal("")).optional(),
  description: z.string().optional(),
  category: z.string().optional(),
  isFeatured: z.boolean(),
  isPublished: z.boolean(),
});

export const serviceSchema = z.object({
  title: z.string().min(2, "Title is required."),
  slug: slugSchema,
  shortDescription: z.string().optional(),
  fullDescription: z.string().optional(),
  includedItems: z.string().optional(),
  order: z.coerce.number().int().default(0),
  isPublished: z.boolean(),
});

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
