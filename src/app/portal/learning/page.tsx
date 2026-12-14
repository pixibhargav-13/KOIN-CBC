import { PageHeader } from "@/components/ui";
import { Lessons } from "./lessons";

export const metadata = { title: "Learning" };

export default function LearningPage() {
  return (
    <>
      <PageHeader title="Learning" sub="Short lessons you can finish before a meeting. Each one adds learning hours to your KOIN Score." />
      <Lessons />
    </>
  );
}
