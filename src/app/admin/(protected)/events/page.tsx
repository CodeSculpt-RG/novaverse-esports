
import { AdminTable } from "@/components/admin/AdminTable";
import { PageHeader } from "@/components/admin/PageHeader";
import { deleteEvent } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { getEvents } from "@/lib/data/content";

export default async function AdminEventsPage() {
  await requireAdmin();
  const events = await getEvents({ useAdmin: true });

  return (
    <>
      <PageHeader title="Events" description="Create, edit, publish, feature, or cancel tournament listings." actionHref="/admin/events/new" actionLabel="New Event" />
      <AdminTable rows={events} editBasePath="/admin/events" deleteAction={deleteEvent} />
    </>
  );
}
