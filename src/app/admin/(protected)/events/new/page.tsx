import { saveEvent } from "@/app/admin/actions";

import { ContentForm } from "@/components/admin/ContentForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/requireAdmin";

export const eventFields = [
  { name: "title", label: "Title", required: true },
  { name: "slug", label: "Slug", required: true },
  { name: "game", label: "Game", required: true },
  { name: "status", label: "Status", type: "select" as const, options: ["upcoming", "live", "completed", "cancelled"] },
  { name: "prizePool", label: "Prize Pool" },
  { name: "totalSlots", label: "Total Slots" },
  { name: "eventDate", label: "Date", type: "date" as const },
  { name: "eventType", label: "Type" },
  { name: "imageUrl", label: "Image URL", type: "url" as const },
  { name: "registrationUrl", label: "Registration URL", type: "url" as const },
  { name: "description", label: "Description", type: "textarea" as const },
  { name: "note", label: "Note", type: "textarea" as const },
  { name: "isFeatured", label: "Featured", type: "checkbox" as const },
  { name: "isPublished", label: "Published", type: "checkbox" as const },
];

export default async function NewEventPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="New Event" description="Add a tournament or competitive experience to the website." />
      <ContentForm fields={eventFields} action={saveEvent.bind(null, null)} cancelHref="/admin/events" submitLabel="Create Event" />
    </>
  );
}
