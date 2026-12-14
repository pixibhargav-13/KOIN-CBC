import { PageHeader } from "@/components/ui";
import { AsksBoard } from "./asks-board";

export const metadata = { title: "Asks & offers" };

export default function AsksPage() {
  return (
    <>
      <PageHeader title="Asks & offers" sub="Say exactly who you want to meet, or what you can offer other members. Replies can become referrals in one tap." />
      <AsksBoard />
    </>
  );
}
