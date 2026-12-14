import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";

export const metadata: Metadata = {
  title: { default: "Chapter console", template: "%s · Chapter console · KOIN" },
};

export default function ChapterLayout({ children }: LayoutProps<"/chapter">) {
  return <AppShell area="/chapter">{children}</AppShell>;
}
