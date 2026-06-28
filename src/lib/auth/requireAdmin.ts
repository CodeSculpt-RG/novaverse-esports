import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export async function requireAdmin() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/admin/login");
  }

  const user = await currentUser();

  if (!user) {
    redirect("/admin/login");
  }

  const adminEmails = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  const primaryEmail = user.emailAddresses[0]?.emailAddress?.toLowerCase().trim();

  const metadataRole = user.publicMetadata?.role;

  const isAdmin =
    metadataRole === "admin" ||
    (!!primaryEmail && adminEmails.includes(primaryEmail));

  console.log("Admin Check =>", { primaryEmail, adminEmails, isAdmin });

  if (!isAdmin) {
    redirect(
      `/unauthorized?email=${encodeURIComponent(primaryEmail ?? "unknown")}`
    );
  }

  return {
    userId,
    user,
    primaryEmail,
  };
}
