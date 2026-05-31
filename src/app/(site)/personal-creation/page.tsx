import type { Metadata } from "next";
import WorkPageHeader from "@/components/WorkPageHeader";
import PersonalCreationGrid from "@/components/PersonalCreationGrid";
import { personalCreations, sectionPreviews } from "@/lib/data";
import { pageTitle } from "@/lib/site";

const preview = sectionPreviews.personalCreation;

export const metadata: Metadata = {
  title: pageTitle(preview.title),
  description: preview.description,
};

export default function PersonalCreationPage() {
  return (
    <main>
      <WorkPageHeader
        eyebrow={preview.eyebrow}
        title={preview.title}
        description={preview.description}
      />
      <div className="mx-auto max-w-7xl px-6 pb-24 md:px-10 md:pb-32 lg:px-12">
        <PersonalCreationGrid items={personalCreations} layout="grid" />
      </div>
    </main>
  );
}
