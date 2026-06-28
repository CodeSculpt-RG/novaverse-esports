import { saveSettings } from "@/app/admin/actions";

import { ContentForm } from "@/components/admin/ContentForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { getSettings } from "@/lib/data/content";

const settingFields = [
  { name: "discord", label: "Discord URL", type: "url" as const },
  { name: "instagram", label: "Instagram URL", type: "url" as const },
  { name: "youtube", label: "YouTube URL", type: "url" as const },
  { name: "linkedin", label: "LinkedIn URL", type: "url" as const },
  { name: "whatsapp", label: "WhatsApp URL", type: "url" as const },
  { name: "contactEmail", label: "Contact Email" },
  { name: "heroHeadline", label: "Hero Headline" },
  { name: "heroSubheadline", label: "Hero Subheadline", type: "textarea" as const },
  { name: "homepageAnnouncement", label: "Homepage Announcement", type: "textarea" as const },
  { name: "seoTitle", label: "SEO Title" },
  { name: "seoDescription", label: "SEO Description", type: "textarea" as const },
];

export default async function AdminSettingsPage() {
  await requireAdmin();
  const settings = await getSettings();

  return (
    <>
      <PageHeader title="Settings" description="Manage core links, homepage text, contact details, announcements, and SEO defaults." />
      <ContentForm fields={settingFields} defaults={settings} action={saveSettings} cancelHref="/admin/dashboard" submitLabel="Save Settings" />
    </>
  );
}
