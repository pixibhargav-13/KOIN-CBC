import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";

export const metadata: Metadata = { title: { default: "Member portal", template: "%s · KOIN portal" } };

export default function PortalLayout({ children }: LayoutProps<"/portal">) {
  return <AppShell area="/portal">{children}</AppShell>;
}
