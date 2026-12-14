import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";

export const metadata: Metadata = {
  title: { default: "Council console", template: "%s · Council console · KOIN" },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <AppShell area="/admin">{children}</AppShell>;
}
