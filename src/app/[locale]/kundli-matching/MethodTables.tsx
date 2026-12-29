const kootasEn = [
  { name: "Varna", max: 1, meaning: "Moon-sign varna. The groom's varna is equal or higher for 1 point." },
  { name: "Vashya", max: 2, meaning: "Mutual attraction of the Moon-sign vashya types." },
  { name: "Tara", max: 3, meaning: "Nakshatra count both ways. Favourable directions score 1.5 each." },
  { name: "Yoni", max: 4, meaning: "Nakshatra yoni animals: same 4, otherwise 2, enemy pair 0." },
  { name: "Graha Maitri", max: 5, meaning: "Friendship of the two Moon-sign lords." },
  { name: "Gana", max: 6, meaning: "Deva, Manushya, or Rakshasa temperament of each nakshatra." },
  { name: "Bhakoot", max: 7, meaning: "Moon-sign distance, with a lord-friendship restoration." },
  { name: "Nadi", max: 8, meaning: "Adi, Madhya, or Antya. Same nadi scores 0 unless both Moons share a sign." },
] as const;

const kootasHi = [
  { name: "वर्ण", max: 1, meaning: "चंद्र राशि का वर्ण। वर का वर्ण समान या ऊँचा हो तो 1 अंक।" },
  { name: "वश्य", max: 2, meaning: "चंद्र राशि के वश्य प्रकारों का पारस्परिक आकर्षण।" },
  { name: "तारा", max: 3, meaning: "नक्षत्र गणना दोनों दिशाओं में। अनुकूल दिशा पर 1.5 अंक।" },
  { name: "योनि", max: 4, meaning: "नक्षत्र योनि: समान 4, अन्यथा 2, शत्रु युग्म 0।" },
  { name: "ग्रह मैत्री", max: 5, meaning: "दोनों चंद्र राशि स्वामियों की मैत्री।" },
  { name: "गण", max: 6, meaning: "प्रत्येक नक्षत्र का देव, मनुष्य या राक्षस गण।" },
  { name: "भकूट", max: 7, meaning: "चंद्र राशि दूरी, स्वामी-मैत्री से अंक लौट सकते हैं।" },
  { name: "नाड़ी", max: 8, meaning: "आदि, मध्य या अन्त्य। समान नाड़ी 0, जब तक दोनों चंद्र एक राशि में न हों।" },
] as const;

const poruthamsEn = [
  "Dina",
  "Gana",
  "Mahendra",
  "Stree Deergha",
  "Yoni",
  "Rasi",
  "Rasi Adhipathi",
  "Vashya",
  "Rajju",
  "Vedha",
] as const;

const poruthamsHi = [
  "दिन",
  "गण",
  "महेन्द्र",
  "स्त्री दीर्घ",
  "योनि",
  "राशि",
  "राशि अधिपति",
  "वश्य",
  "रज्जु",
  "वेध",
] as const;

export function KundliMethodTables({ locale }: { locale: string }) {
  const hi = locale === "hi";
  const kootas = hi ? kootasHi : kootasEn;
  const poruthams = hi ? poruthamsHi : poruthamsEn;

  return (
    <div className="mt-16 max-w-3xl mx-auto space-y-12">
      <section>
        <h2
          className="mb-4"
          style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h3)", fontWeight: 500 }}
        >
          {hi ? "आठ कूट और अधिकतम अंक" : "The eight kootas and their maximums"}
        </h2>
        <p className="text-sm text-[var(--color-muted-fg)] leading-relaxed mb-4">
          {hi
            ? "यह तालिका कैलकुलेटर के अष्टकूट नियमों से मेल खाती है। योग अधिकतम 36 है।"
            : "This table matches the Ashtakoota rules in the calculator. The maximum total is 36."}
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border-subtle)]">
                <th className="text-left py-2">{hi ? "कूट" : "Koota"}</th>
                <th className="text-right py-2">{hi ? "अधिकतम" : "Max"}</th>
                <th className="text-left py-2 pl-4">{hi ? "यह क्या देखता है" : "What it measures"}</th>
              </tr>
            </thead>
            <tbody>
              {kootas.map((row) => (
                <tr key={row.name} className="border-b border-[var(--color-border-subtle)]">
                  <td className="py-2">{row.name}</td>
                  <td className="py-2 text-right">{row.max}</td>
                  <td className="py-2 pl-4 text-[var(--color-muted-fg)]">{row.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2
          className="mb-4"
          style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h3)", fontWeight: 500 }}
        >
          {hi ? "गुण योग के वर्ग" : "Guna score bands"}
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border-subtle)]">
                <th className="text-left py-2">{hi ? "योग" : "Total"}</th>
                <th className="text-left py-2 pl-4">{hi ? "इस कैलकुलेटर का पाठ" : "How this calculator reads it"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[var(--color-border-subtle)]">
                <td className="py-2">{hi ? "18 से कम" : "Below 18"}</td>
                <td className="py-2 pl-4 text-[var(--color-muted-fg)]">
                  {hi
                    ? "पारंपरिक न्यूनतम से नीचे। कई कूट तनाव में हैं; यह विवाह का फैसला नहीं है।"
                    : "Under the traditional minimum. Several kootas are strained. This is not a verdict on the marriage."}
                </td>
              </tr>
              <tr className="border-b border-[var(--color-border-subtle)]">
                <td className="py-2">18–24</td>
                <td className="py-2 pl-4 text-[var(--color-muted-fg)]">
                  {hi
                    ? "स्वीकार्य वर्ग। वास्तविक विवाहों में यह सबसे आम बैंड है।"
                    : "Acceptable band. This is the most common range for real marriages."}
                </td>
              </tr>
              <tr className="border-b border-[var(--color-border-subtle)]">
                <td className="py-2">{hi ? "25 और ऊपर" : "25 and above"}</td>
                <td className="py-2 pl-4 text-[var(--color-muted-fg)]">
                  {hi ? "मजबूत गुण योग। अधिकांश कूट मेल खाते हैं।" : "Strong guna total. Most kootas align."}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2
          className="mb-4"
          style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h3)", fontWeight: 500 }}
        >
          {hi ? "नाड़ी, भकूट और मंगल — इस उपकरण के नियम" : "Nadi, Bhakoot, and Mangal on this tool"}
        </h2>
        <div className="space-y-4 text-sm text-[var(--color-muted-fg)] leading-relaxed">
          <p>
            {hi
              ? "नाड़ी: समान नाड़ी पर अंक 0। यह उपकरण 8 अंक केवल तब लौटाता है जब दोनों चंद्र एक ही निरयण राशि में हों। पद-आधारित नाड़ी निवारण यहाँ नहीं है।"
              : "Nadi: the same nadi scores 0. This tool restores 8 points only when both Moons share a sidereal sign. It does not apply pada-based Nadi cancellation."}
          </p>
          <p>
            {hi
              ? "भकूट: 2/12, 5/9 या 6/8 दूरी पर अंक 0, जब तक चंद्र राशि स्वामी एक ही ग्रह न हों या परस्पर मित्र न हों। तब यह उपकरण 7 अंक देता है।"
              : "Bhakoot: distances 2/12, 5/9, or 6/8 score 0 unless the Moon-sign lords are the same planet or mutual friends. This tool then awards 7."}
          </p>
          <p>
            {hi
              ? "मंगल दोष: लग्न से भाव 1, 2, 4, 7, 8 और 12। जन्म समय और नगर आवश्यक हैं। समय या नगर न हो तो लग्न नहीं बनता और मंगल जाँच रुक जाती है।"
              : "Mangal dosha: counted from the lagna in houses 1, 2, 4, 7, 8, and 12. Birth time and city are required. Without them the lagna is unknown and this check cannot run."}
          </p>
        </div>
      </section>

      <section>
        <h2
          className="mb-4"
          style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h3)", fontWeight: 500 }}
        >
          {hi ? "दस पोरुथम" : "The ten poruthams"}
        </h2>
        <p className="text-sm text-[var(--color-muted-fg)] leading-relaxed mb-4">
          {hi
            ? "गणना के बाद प्रत्येक पोरुथम पास या फेल दिखता है। सूची यह है:"
            : "After you calculate, each porutham is marked pass or fail. The ten names are:"}
        </p>
        <ol className="list-decimal pl-5 text-sm space-y-1">
          {poruthams.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}
