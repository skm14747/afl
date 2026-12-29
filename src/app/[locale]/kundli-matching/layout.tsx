import { toolMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale === "hi") {
    return toolMetadata({
      title: "कुंडली मिलान — 36 गुण, मंगल दोष, पोरुथम",
      description:
        "कुंडली मिलान: लाहिड़ी निरयण अष्टकूट अंक, मंगल दोष और दस तमिल पोरुथम। गणना ब्राउज़र में होती है।",
      ogTitle: "कुंडली मिलान — AstrologyForLove",
      ogDescription: "निरयण चंद्र और मंगल से 36 गुण, मंगल दोष और पोरुथम।",
      href: "/kundli-matching",
      locale,
    });
  }
  return toolMetadata({
    title: "Kundli Matching — 36 Guna, Mangal Dosha, Porutham",
    description:
      "Vedic kundli matching with Ashtakoota points, Mangal dosha, and the ten Tamil poruthams. Lahiri sidereal. Calculated in the browser.",
    ogTitle: "Kundli Matching — AstrologyForLove",
    ogDescription: "36 guna, Mangal dosha, and porutham from sidereal Moon and Mars.",
    href: "/kundli-matching",
    locale,
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
