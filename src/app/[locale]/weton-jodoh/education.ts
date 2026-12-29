import type { EducationalContent } from "@/components/education/EducationalSections";

export const wetonJodohEducation: EducationalContent = {
  toolId: "weton-jodoh",
  howItWorks: {
    title: "How Weton Jodoh Works",
    paragraphs: [
      "A weton is the pair of names a Javanese date carries: one of the seven weekdays (saptawara) and one of the five market days (pancawara: Legi, Pahing, Pon, Wage, Kliwon). Each name has a neptu value. This calculator converts each Gregorian birth date to that weton, adds the two neptu totals, and maps the remainder after dividing by 8 to one of eight jodoh labels.",
      "Hari neptu on this tool run from 3 to 9, not 1 to 7: Selasa 3, Senin 4, Minggu 5, Jumat 6, Rabu 7, Kamis 8, Sabtu 9. Pasaran neptu are Legi 5, Pahing 9, Pon 7, Wage 4, and Kliwon 8. A person's weton neptu is the hari value plus the pasaran value.",
      "The combined total is divided by 8. Remainder 0 is Pesthi, 1 Pegat, 2 Ratu, 3 Jodoh, 4 Topo, 5 Tinari, 6 Padu, and 7 Sujanan. The divisor is 8, not 9. All of this arithmetic runs in your browser.",
    ],
  },
  whatThisTellsYou: {
    title: "What This Reading Tells You",
    points: [
      {
        heading: "Each person's weton",
        body: "You see the weekday, the pasaran, and the neptu for Person A and Person B. Those three facts are the whole input to the jodoh label. Birth time and place are not used.",
      },
      {
        heading: "The remainder-8 label",
        body: "The eight labels describe a traditional theme: harmony, a need for mature speech, respect, complementarity, early hard work, easier fortune, lively friction, or a call for openness. They are primbon shorthand, not a personality test and not a forecast of money or spiritual rank.",
      },
      {
        heading: "Worked example",
        body: "10 May 1998 is Minggu Kliwon (neptu 13). 19 March 1999 is Jumat Pon (neptu 13). The sum is 26. 26 divided by 8 leaves remainder 2, which this table reads as Ratu.",
      },
      {
        heading: "Cultural context",
        body: "Weton jodoh is one primbon calculation among others. Families may also consider names, birth order, and the advice of elders. This page reports the calendar arithmetic and the traditional label. It does not replace conversation or commitment.",
      },
    ],
  },
  astrologyBehindIt: {
    title: "The Calendar Behind Weton Jodoh",
    paragraphs: [
      "Weton jodoh belongs to Javanese primbon, a practical calendar tradition that mixes older Hindu-Buddhist, Islamic, and local Javanese layers. It is independent of Western tropical astrology and of Vedic kundli matching.",
      "The pancawara cycle is treated as unbroken. This tool anchors it so that 17 August 1945 is Friday Legi, and 1 January 1900 is Monday Pahing. From that count, every Gregorian date receives a weekday and a pasaran.",
      "The 35-day weton cycle (5 × 7) still appears in Javanese scheduling for ceremonies and household timing. Using it for a love match is a cultural reading. The label names a traditional theme for the pair; it does not measure financial alignment or spiritual rank.",
    ],
  },
};

export const wetonJodohEducationId: EducationalContent = {
  toolId: "weton-jodoh",
  howItWorks: {
    title: "Cara Kerja Weton Jodoh",
    paragraphs: [
      "Weton adalah pasangan nama yang melekat pada suatu tanggal Jawa: salah satu dari tujuh hari (saptawara) dan salah satu dari lima pasaran (pancawara: Legi, Pahing, Pon, Wage, Kliwon). Setiap nama punya nilai neptu. Kalkulator ini mengubah setiap tanggal lahir Masehi menjadi weton itu, menjumlahkan neptu kedua orang, lalu memetakan sisa bagi 8 ke salah satu dari delapan label jodoh.",
      "Neptu hari pada alat ini berkisar 3 sampai 9, bukan 1 sampai 7: Selasa 3, Senin 4, Minggu 5, Jumat 6, Rabu 7, Kamis 8, Sabtu 9. Neptu pasaran adalah Legi 5, Pahing 9, Pon 7, Wage 4, dan Kliwon 8. Neptu weton seseorang adalah nilai hari ditambah nilai pasaran.",
      "Jumlah gabungan dibagi 8. Sisa 0 adalah Pesthi, 1 Pegat, 2 Ratu, 3 Jodoh, 4 Topo, 5 Tinari, 6 Padu, dan 7 Sujanan. Pembaginya 8, bukan 9. Seluruh hitungan ini berjalan di peramban Anda.",
    ],
  },
  whatThisTellsYou: {
    title: "Apa yang Dibaca dari Hasil Ini",
    points: [
      {
        heading: "Weton masing-masing",
        body: "Anda melihat hari, pasaran, dan neptu untuk Orang A dan Orang B. Ketiga fakta itu adalah seluruh masukan bagi label jodoh. Jam dan tempat lahir tidak dipakai.",
      },
      {
        heading: "Label sisa bagi 8",
        body: "Delapan label menamai tema tradisional: rukun, kebutuhan komunikasi yang dewasa, rasa hormat, saling melengkapi, kerja keras di awal, rezeki yang lebih longgar, gesekan yang hidup, atau ajakan untuk terbuka. Itu singkatan primbon, bukan tes kepribadian dan bukan ramalan uang atau derajat spiritual.",
      },
      {
        heading: "Contoh hitungan",
        body: "10 Mei 1998 adalah Minggu Kliwon (neptu 13). 19 Maret 1999 adalah Jumat Pon (neptu 13). Jumlahnya 26. 26 dibagi 8 bersisa 2, yang pada tabel ini dibaca sebagai Ratu.",
      },
      {
        heading: "Konteks budaya",
        body: "Weton jodoh adalah salah satu hitungan primbon di antara yang lain. Keluarga juga dapat mempertimbangkan nama, urutan kelahiran, dan nasihat orang tua. Halaman ini menampilkan hitungan kalender dan label tradisional. Ia tidak menggantikan percakapan atau komitmen.",
      },
    ],
  },
  astrologyBehindIt: {
    title: "Kalender di Balik Weton Jodoh",
    paragraphs: [
      "Weton jodoh termasuk primbon Jawa, tradisi kalender praktis yang memadukan lapisan Hindu-Buddha, Islam, dan Jawa setempat. Ia terpisah dari astrologi tropis Barat dan dari pencocokan kundli Veda.",
      "Siklus pancawara diperlakukan sebagai tidak terputus. Alat ini menambatkannya sehingga 17 Agustus 1945 adalah Jumat Legi, dan 1 Januari 1900 adalah Senin Pahing. Dari hitungan itu, setiap tanggal Masehi mendapat hari dan pasaran.",
      "Siklus weton 35 hari (5 × 7) masih muncul dalam penjadwalan Jawa untuk upacara dan waktu rumah tangga. Memakainya untuk jodoh adalah bacaan budaya. Label itu menamai tema tradisional bagi pasangan; ia tidak mengukur keselarasan keuangan atau derajat spiritual.",
    ],
  },
};
