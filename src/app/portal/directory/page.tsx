import { PageHeader } from "@/components/ui";
import { DirectorySearch } from "./search";

export const metadata = { title: "Member directory" };

export default function DirectoryPage() {
  return (
    <>
      <PageHeader title="Member directory" sub="Every member across every chapter. Search by name, business or profession." />
      <DirectorySearch />
    </>
  );
}
