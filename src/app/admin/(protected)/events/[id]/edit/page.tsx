import { notFound } from "next/navigation";
import { saveEvent } from "@/app/admin/actions";

import { ContentForm } from "@/components/admin/ContentForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { eventFields } from "../../new/page";

export default async function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const supabase = createSupabaseAdminClient();
  const { data: event } = await supabase.from("events").select("*").eq("id", id).single();
  if (!event) notFound();

  return (
    <>
      <PageHeader title="Edit Event" description="Update tournament details, publishing, and featured status." />
      <ContentForm
        fields={eventFields}
        action={saveEvent.bind(null, id)}
        cancelHref="/admin/events"
        submitLabel="Save Event"
        defaults={{
          title: event.title,
          slug: event.slug,
          game: event.game,
          status: event.status,
          prizePool: event.prize_pool || undefined,
          totalSlots: event.total_slots || undefined,
          eventDate: event.event_date ? new Date(event.event_date).toISOString().slice(0, 10) : "",
          eventType: event.event_type || undefined,
          description: event.description || undefined,
          note: event.note || undefined,
          imageUrl: event.image_url || undefined,
          registrationUrl: event.registration_url || undefined,
          isFeatured: event.is_featured,
          isPublished: event.is_published,
        }}
      />
    </>
  );
}
