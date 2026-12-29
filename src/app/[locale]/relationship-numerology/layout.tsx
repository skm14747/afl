import { toolMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return toolMetadata({
    title: "Relationship Numerology — Life Path Compatibility",
    description: "Calculate Life Path numbers and discover numerological relationship compatibility. Understand shared tendencies, strengths, and potential challenges.",
    ogTitle: "Relationship Numerology — AstrologyForLove",
    ogDescription: "Life Path number compatibility calculator for relationships.",
    href: "/relationship-numerology",
    locale,
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
