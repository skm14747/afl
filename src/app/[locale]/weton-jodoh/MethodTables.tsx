const hariEn = [
  ["Minggu", "5"],
  ["Senin", "4"],
  ["Selasa", "3"],
  ["Rabu", "7"],
  ["Kamis", "8"],
  ["Jumat", "6"],
  ["Sabtu", "9"],
] as const;

const pasaran = [
  ["Legi", "5"],
  ["Pahing", "9"],
  ["Pon", "7"],
  ["Wage", "4"],
  ["Kliwon", "8"],
] as const;

const jodoh = [
  ["0", "Pesthi", "Harmonious, peaceful, and enduring.", "Rukun, tenteram, dan damai hingga tua."],
  ["1", "Pegat", "Tests the ego; maturity in communication is needed.", "Ujian ego dan butuh kedewasaan komunikasi."],
  ["2", "Ratu", "Respected and admired; a harmonious match.", "Dihormati, disegani, jodoh harmonis."],
  ["3", "Jodoh", "Complementary in body and spirit.", "Saling melengkapi lahir dan batin sejati."],
  ["4", "Topo", "Hard work at the start, sweet fruit later.", "Kerja keras di awal berbuah manis."],
  ["5", "Tinari", "Fortune and blessings come easily.", "Dimudahkan rezeki dan keberuntungan."],
  ["6", "Padu", "Dynamic; resolved with an embrace.", "Dinamis, diselesaikan dengan pelukan."],
  ["7", "Sujanan", "Transparency and openness are essential.", "Fokus transparansi dan keterbukaan hati."],
] as const;

export function WetonMethodTables({ locale }: { locale: string }) {
  const id = locale === "id";

  return (
    <div className="mt-16 max-w-3xl mx-auto space-y-12">
      <section>
        <h2
          className="mb-4"
          style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h3)", fontWeight: 500 }}
        >
          {id ? "Tabel neptu hari dan pasaran" : "Hari and pasaran neptu tables"}
        </h2>
        <p className="text-sm text-[var(--color-muted-fg)] leading-relaxed mb-4">
          {id
            ? "Nilai ini sama dengan kalkulator. Neptu hari berkisar 3 sampai 9, bukan 1 sampai 7."
            : "These values match the calculator. Hari neptu run from 3 to 9, not 1 to 7."}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border-subtle)]">
                  <th className="text-left py-2">{id ? "Hari (saptawara)" : "Hari (saptawara)"}</th>
                  <th className="text-right py-2">Neptu</th>
                </tr>
              </thead>
              <tbody>
                {hariEn.map(([name, value]) => (
                  <tr key={name} className="border-b border-[var(--color-border-subtle)]">
                    <td className="py-2">{name}</td>
                    <td className="py-2 text-right">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border-subtle)]">
                  <th className="text-left py-2">{id ? "Pasaran (pancawara)" : "Pasaran (pancawara)"}</th>
                  <th className="text-right py-2">Neptu</th>
                </tr>
              </thead>
              <tbody>
                {pasaran.map(([name, value]) => (
                  <tr key={name} className="border-b border-[var(--color-border-subtle)]">
                    <td className="py-2">{name}</td>
                    <td className="py-2 text-right">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section>
        <h2
          className="mb-4"
          style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h3)", fontWeight: 500 }}
        >
          {id ? "Tabel sisa bagi 8" : "Remainder-8 jodoh table"}
        </h2>
        <p className="text-sm text-[var(--color-muted-fg)] leading-relaxed mb-4">
          {id
            ? "Jumlahkan neptu kedua orang, bagi 8, lalu baca sisanya. Pembaginya 8, bukan 9."
            : "Add both neptu values, divide by 8, and read the remainder. The divisor is 8, not 9."}
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border-subtle)]">
                <th className="text-left py-2">{id ? "Sisa" : "Remainder"}</th>
                <th className="text-left py-2">{id ? "Label" : "Label"}</th>
                <th className="text-left py-2 pl-4">{id ? "Bacaan tradisional" : "Traditional reading"}</th>
              </tr>
            </thead>
            <tbody>
              {jodoh.map(([remainder, label, en, indo]) => (
                <tr key={label} className="border-b border-[var(--color-border-subtle)]">
                  <td className="py-2">{remainder}</td>
                  <td className="py-2">{label}</td>
                  <td className="py-2 pl-4 text-[var(--color-muted-fg)]">{id ? indo : en}</td>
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
          {id ? "Contoh: 10 Mei 1998 dan 19 Maret 1999" : "Worked example: 10 May 1998 and 19 March 1999"}
        </h2>
        <div className="space-y-3 text-sm text-[var(--color-muted-fg)] leading-relaxed">
          <p>
            {id
              ? "10 Mei 1998 jatuh pada Minggu Kliwon. Neptu Minggu 5 ditambah Kliwon 8 sama dengan 13."
              : "10 May 1998 is Minggu Kliwon. Minggu neptu 5 plus Kliwon neptu 8 equals 13."}
          </p>
          <p>
            {id
              ? "19 Maret 1999 jatuh pada Jumat Pon. Neptu Jumat 6 ditambah Pon 7 sama dengan 13."
              : "19 March 1999 is Jumat Pon. Jumat neptu 6 plus Pon neptu 7 equals 13."}
          </p>
          <p>
            {id
              ? "Jumlah 13 + 13 = 26. 26 dibagi 8 bersisa 2. Tabel sisa bagi 8 membaca sisa 2 sebagai Ratu."
              : "The sum is 13 + 13 = 26. 26 divided by 8 leaves remainder 2. The remainder-8 table reads remainder 2 as Ratu."}
          </p>
        </div>
      </section>
    </div>
  );
}
