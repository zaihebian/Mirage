import type { Metadata } from "next";
import { ProfileView } from "@/components/profile-view";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Profile",
  path: "/profile",
  noIndex: true,
});

export default function ProfilePage() {
  return <ProfileView />;
}
