import { toolMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale === "id") {
    return toolMetadata({
      title: "Kalkulator Weton Jodoh — Neptu dan Delapan Label",
      description:
        "Masukkan dua tanggal lahir untuk melihat weton (hari dan pasaran), jumlah neptu, sisa bagi 8, dan bacaan jodoh tradisional. Alat budaya, bukan vonis.",
      ogTitle: "Kalkulator Weton Jodoh — AstrologyForLove",
      ogDescription:
        "Weton jodoh Jawa dari dua tanggal lahir. Neptu, pasaran, dan delapan label jodoh.",
      href: "/weton-jodoh",
      locale,
    });
  }
  return toolMetadata({
    title: "Weton Jodoh — Javanese Love-Match Calculator",
    description:
      "Enter two birth dates and see each person's weton (Javanese weekday and market day), the neptu total, and the traditional jodoh reading. A cultural tool, not a verdict.",
    ogTitle: "Weton Jodoh Calculator — AstrologyForLove",
    ogDescription:
      "Javanese weton love-match from two birth dates. Neptu, pasaran, and the eight jodoh labels.",
    href: "/weton-jodoh",
    locale,
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
