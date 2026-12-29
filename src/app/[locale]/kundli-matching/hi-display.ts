const KOOTA_HI: Record<string, string> = {
  Varna: "वर्ण",
  Vashya: "वश्य",
  Tara: "तारा",
  Yoni: "योनि",
  "Graha Maitri": "ग्रह मैत्री",
  Gana: "गण",
  Bhakoot: "भकूट",
  Nadi: "नाड़ी",
};

const PORUTHAM_HI: Record<string, string> = {
  Dina: "दिन",
  Gana: "गण",
  Mahendra: "महेन्द्र",
  "Stree Deergha": "स्त्री दीर्घ",
  Yoni: "योनि",
  Rasi: "राशि",
  "Rasi Adhipathi": "राशि अधिपति",
  Vashya: "वश्य",
  Rajju: "रज्जु",
  Vedha: "वेध",
};

const SIGN_HI: Record<string, string> = {
  Aries: "मेष",
  Taurus: "वृषभ",
  Gemini: "मिथुन",
  Cancer: "कर्क",
  Leo: "सिंह",
  Virgo: "कन्या",
  Libra: "तुला",
  Scorpio: "वृश्चिक",
  Sagittarius: "धनु",
  Capricorn: "मकर",
  Aquarius: "कुम्भ",
  Pisces: "मीन",
};

const LORD_HI: Record<string, string> = {
  Sun: "सूर्य",
  Moon: "चंद्र",
  Mars: "मंगल",
  Mercury: "बुध",
  Jupiter: "गुरु",
  Venus: "शुक्र",
  Saturn: "शनि",
};

const DASHA_HI: Record<string, string> = {
  ...LORD_HI,
  Rahu: "राहु",
  Ketu: "केतु",
};

const YONI_HI: Record<string, string> = {
  Horse: "अश्व",
  Elephant: "गज",
  Sheep: "मेष",
  Serpent: "सर्प",
  Dog: "श्वान",
  Cat: "मार्जार",
  Rat: "मूषक",
  Cow: "गौ",
  Buffalo: "महिष",
  Tiger: "व्याघ्र",
  Deer: "मृग",
  Monkey: "वानर",
  Mongoose: "नकुल",
  Lion: "सिंह",
};

const GANA_HI: Record<string, string> = {
  deva: "देव",
  manushya: "मनुष्य",
  rakshasa: "राक्षस",
};

const STAR_HI: Record<string, string> = {
  Ashwini: "अश्विनी",
  Bharani: "भरणी",
  Krittika: "कृत्तिका",
  Rohini: "रोहिणी",
  Mrigashira: "मृगशिरा",
  Ardra: "आर्द्रा",
  Punarvasu: "पुनर्वसु",
  Pushya: "पुष्य",
  Ashlesha: "आश्लेषा",
  Magha: "मघा",
  "Purva Phalguni": "पूर्वा फाल्गुनी",
  "Uttara Phalguni": "उत्तरा फाल्गुनी",
  Hasta: "हस्त",
  Chitra: "चित्रा",
  Swati: "स्वाति",
  Vishakha: "विशाखा",
  Anuradha: "अनुराधा",
  Jyeshtha: "ज्येष्ठा",
  Mula: "मूल",
  "Purva Ashadha": "पूर्वाषाढ़ा",
  "Uttara Ashadha": "उत्तराषाढ़ा",
  Shravana: "श्रवण",
  Dhanishta: "धनिष्ठा",
  Shatabhisha: "शतभिषा",
  "Purva Bhadrapada": "पूर्वा भाद्रपद",
  "Uttara Bhadrapada": "उत्तरा भाद्रपद",
  Revati: "रेवती",
};

function mapWords(text: string, dict: Record<string, string>): string {
  return Object.entries(dict).reduce(
    (acc, [en, hi]) => acc.replaceAll(en, hi),
    text,
  );
}

export function hiKootaName(name: string): string {
  return KOOTA_HI[name] ?? name;
}

export function hiPoruthamName(name: string): string {
  return PORUTHAM_HI[name] ?? name;
}

export function hiSign(sign: string): string {
  return SIGN_HI[sign] ?? sign;
}

export function hiStar(star: string): string {
  return STAR_HI[star] ?? star;
}

export function hiDashaLord(lord: string): string {
  return DASHA_HI[lord] ?? lord;
}

export function hiNote(note: string): string {
  const exact: Record<string, string> = {
    "The groom’s Moon-sign varna is equal or higher.": "वर की चंद्र राशि का वर्ण समान या ऊँचा है।",
    "The groom's Moon-sign varna is equal or higher.": "वर की चंद्र राशि का वर्ण समान या ऊँचा है।",
    "The groom’s Moon-sign varna is lower.": "वर की चंद्र राशि का वर्ण नीचा है।",
    "The groom's Moon-sign varna is lower.": "वर की चंद्र राशि का वर्ण नीचा है।",
    "Same vashya type.": "समान वश्य प्रकार।",
    "Partial vashya match.": "आंशिक वश्य मिलान।",
    "Vashya types do not attract.": "वश्य प्रकार आकर्षित नहीं करते।",
    "Both tara counts are favorable.": "दोनों तारा गणनाएँ अनुकूल हैं।",
    "One direction is favorable.": "एक दिशा अनुकूल है।",
    "Both tara counts are strained.": "दोनों तारा गणनाएँ तनाव में हैं।",
    "Moon signs sit in a supportive distance.": "चंद्र राशियाँ सहायक दूरी पर हैं।",
    "Sign-distance dosha is cancelled because the Moon-sign lords are friends.":
      "राशि-दूरी दोष निवारित है क्योंकि चंद्र राशि स्वामी मित्र हैं।",
    "Different nadis. This koota passes.": "भिन्न नाड़ी। यह कूट पास है।",
    "Same nadi. This is the heaviest single dosha.": "समान नाड़ी। यह सबसे भारी एकल दोष है।",
    "Same nadi, cancelled because both Moons are in the same sign.":
      "समान नाड़ी, निवारित क्योंकि दोनों चंद्र एक ही राशि में हैं।",
    "Birth time and place are required to judge Mangal dosha from the lagna.":
      "लग्न से मंगल दोष देखने के लिए जन्म समय और स्थान आवश्यक हैं।",
    "Star count is favorable.": "नक्षत्र गणना अनुकूल है।",
    "Star count falls in a strained tara.": "नक्षत्र गणना तनाव वाली तारा में आती है।",
    "The count supports children and wellbeing.": "गणना संतान और कुशल का समर्थन करती है।",
    "Mahendra count is absent.": "महेन्द्र गणना अनुपस्थित है।",
    "More than 13 stars from bride to groom.": "वधू से वर तक 13 से अधिक नक्षत्र।",
    "Fewer than 14 stars from bride to groom.": "वधू से वर तक 14 से कम नक्षत्र।",
    "Moon-sign distance passes.": "चंद्र राशि दूरी पास है।",
    "Moon-sign distance is strained.": "चंद्र राशि दूरी तनाव में है।",
    "Moon-sign lords are not enemies.": "चंद्र राशि स्वामी शत्रु नहीं हैं।",
    "Moon-sign lords are enemies.": "चंद्र राशि स्वामी शत्रु हैं।",
    "Vashya types can attract.": "वश्य प्रकार आकर्षित कर सकते हैं।",
    "Different rajju.": "भिन्न रज्जु।",
    "Same rajju. This porutham fails.": "समान रज्जु। यह पोरुथम फेल है।",
    "No vedha pair.": "वेध युग्म नहीं।",
    "These nakshatras are a vedha pair.": "ये नक्षत्र वेध युग्म हैं।",
  };
  if (exact[note]) return exact[note];

  let text = note;
  const bhakoot = text.match(
    /^Moon signs are (\d+) and (\d+) signs apart, a classic Bhakoot strain\.$/,
  );
  if (bhakoot) {
    return `चंद्र राशियाँ ${bhakoot[1]} और ${bhakoot[2]} राशि दूर हैं, शास्त्रीय भकूट तनाव।`;
  }
  const marsOut = text.match(/^Sidereal Mars is in house (\d+), outside the Mangal houses\.$/);
  if (marsOut) {
    return `निरयण मंगल भाव ${marsOut[1]} में है, मंगल भावों से बाहर।`;
  }
  const marsCancel = text.match(/^Mars is in house (\d+) in ([A-Za-z]+), a classical cancellation\.$/);
  if (marsCancel) {
    return `मंगल भाव ${marsCancel[1]} में ${hiSign(marsCancel[2])} राशि में है, शास्त्रीय निवारण।`;
  }
  const marsDosha = text.match(/^Sidereal Mars in house (\d+) forms Mangal dosha\.$/);
  if (marsDosha) {
    return `निरयण मंगल भाव ${marsDosha[1]} में मंगल दोष बनाता है।`;
  }
  const lords = text.match(/^([A-Za-z]+) and ([A-Za-z]+) rule the Moon signs\.$/);
  if (lords) {
    return `${LORD_HI[lords[1]] ?? lords[1]} और ${LORD_HI[lords[2]] ?? lords[2]} चंद्र राशियों के स्वामी हैं।`;
  }

  text = mapWords(text, YONI_HI);
  text = mapWords(text, GANA_HI);
  text = text.replace(" and ", " और ").replace(" with ", " और ").replace(/\.$/, "।");
  return text;
}
