import { toolMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return toolMetadata({
    title: "Venus–Mars Attraction Calculator — Romantic Chemistry",
    description:
    "Compare two birth charts for Venus–Mars cross-aspects. See which contacts create magnetic pull, romantic friction, and physical chemistry between two people.",
    ogTitle: "Venus–Mars Attraction Calculator — AstrologyForLove",
    ogDescription:
    "Venus meets Mars across two charts. See where the chemistry sparks and where it challenges.",
    href: "/venus-mars-attraction",
    locale,
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
