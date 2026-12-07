
import { notFound } from "next/navigation";
import { experiences } from "@/src/data/experiences";
import ExperienceDetails from "@/src/components/ExperienceDetails";

export function generateStaticParams() {
  return experiences.map((experience) => ({
    slug: experience.slug,
  }));
}

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experience = experiences.find((item) => item.slug === slug);

  if (!experience) {
    notFound();
  }

  return <ExperienceDetails experience={experience} />;
}
