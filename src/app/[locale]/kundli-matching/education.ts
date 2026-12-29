import type { EducationalContent } from "@/components/education/EducationalSections";

export const kundliMatchingEducation: EducationalContent = {
  toolId: "kundli-matching",
  howItWorks: {
    title: "How Kundli Matching Works",
    paragraphs: [
      "Kundli Matching on this page is a Lahiri sidereal reading of two birth charts. The calculator finds each person's Moon nakshatra and Moon sign, then scores the eight Ashtakoota kootas for a total out of 36. It also checks Mangal dosha from the lagna and lists the ten Tamil poruthams. All of that work happens in your browser.",
      "Person A is read as the bride and Person B as the groom, because Varna and Gana are directional. Tara is counted both ways, so swapping the charts does not change the Tara total. A birth date is enough to estimate the Moon. A birth time and city are required before Mangal dosha can be judged from the lagna.",
      "The eight kootas and their maximums match the calculator: Varna 1, Vashya 2, Tara 3, Yoni 4, Graha Maitri 5, Gana 6, Bhakoot 7, and Nadi 8. After you calculate, the same table appears with the points this pair actually earned.",
    ],
  },
  whatThisTellsYou: {
    title: "What This Match Tells You",
    points: [
      {
        heading: "Score bands",
        body: "This calculator treats a total below 18 as under the traditional minimum, 18–24 as the usual acceptable band, and 25 or above as a strong guna total. Half-points from Tara or Graha Maitri can land between those whole numbers; 24.5 still sits in the 18–24 reading until the total reaches 25.",
      },
      {
        heading: "Nadi",
        body: "Nadi is worth 8 points. If both Moons share the same nadi (Adi, Madhya, or Antya), the koota scores 0. This tool restores the 8 points only when both Moons also share the same sidereal sign. It does not cancel Nadi from nakshatra pada.",
      },
      {
        heading: "Bhakoot",
        body: "Bhakoot is worth 7 points. Moon-sign distances of 2/12, 5/9, or 6/8 score 0, unless the two Moon-sign lords are the same planet or mutual friends. In that case this tool awards the full 7.",
      },
      {
        heading: "Mangal dosha",
        body: "Mangal is judged from sidereal Mars counted from the lagna. Houses 1, 2, 4, 7, 8, and 12 are the Mangal houses. Without a birth time and city, the lagna is unknown and this check cannot run. Classical cancellations, including Mars in its own or exaltation sign, are applied when the chart qualifies.",
      },
      {
        heading: "Gana",
        body: "Gana (6 points) groups each nakshatra as Deva, Manushya, or Rakshasa. Same-gana pairs score 6. A Deva bride with a Manushya groom, or the reverse, scores 5. Other mixed pairs score lower. These are temperament labels used in the matching tables.",
      },
      {
        heading: "Ten poruthams",
        body: "Alongside the 36 guna, the result lists Dina, Gana, Mahendra, Stree Deergha, Yoni, Rasi, Rasi Adhipathi, Vashya, Rajju, and Vedha. Each porutham is a pass or fail used in Tamil marriage matching.",
      },
    ],
  },
  astrologyBehindIt: {
    title: "The Astrology Behind Kundli Matching",
    paragraphs: [
      "Vedic matching centres on the Moon because the Moon is read as the mind and the daily emotional weather of a marriage. The Moon moves through 27 nakshatras, each spanning 13°20' of the sidereal zodiac. Ashtakoota uses that lunar position, not the Western tropical Sun sign.",
      "The Lahiri ayanamsa converts tropical longitudes from the astronomy-engine ephemeris into sidereal positions. That is why this page will not match the tropical marriage-compatibility score: the two tools use different zodiacs and different rules.",
      "A guna total is one input. Families also look at Mangal dosha, the poruthams, Navamsa, and dasha periods, which this calculator shows after you enter both charts. A low score names strained kootas. It is not a verdict on whether two people should marry.",
      "Classical sources such as Brihat Parashara Hora Shastra describe these matching rules. Practitioners still differ on some cancellations. This page follows the rules coded in the calculator so the education and the result stay the same.",
    ],
  },
};

export const kundliMatchingEducationHi: EducationalContent = {
  toolId: "kundli-matching",
  howItWorks: {
    title: "कुंडली मिलान कैसे काम करता है",
    paragraphs: [
      "यह कुंडली मिलान पृष्ठ दो जन्म कुंडलियों का लाहिड़ी निरयण पाठ है। कैलकुलेटर प्रत्येक व्यक्ति का चंद्र नक्षत्र और चंद्र राशि निकालता है, फिर आठ अष्टकूट कूटों का योग 36 में से देता है। यह लग्न से मंगल दोष भी जाँचता है और दस तमिल पोरुथम सूचीबद्ध करता है। सारी गणना आपके ब्राउज़र में होती है।",
      "व्यक्ति अ को वधू और व्यक्ति ब को वर माना जाता है, क्योंकि वर्ण और गण दिशात्मक हैं। तारा दोनों दिशाओं में गिना जाता है, इसलिए कुंडलियाँ बदलने पर तारा का योग नहीं बदलता। चंद्र का अनुमान जन्म तिथि से लग सकता है। लग्न से मंगल दोष देखने के लिए जन्म समय और नगर आवश्यक हैं।",
      "आठ कूट और उनके अधिकतम अंक कैलकुलेटर से मेल खाते हैं: वर्ण 1, वश्य 2, तारा 3, योनि 4, ग्रह मैत्री 5, गण 6, भकूट 7 और नाड़ी 8। गणना के बाद यही तालिका इस जोड़े के वास्तविक अंक दिखाती है।",
    ],
  },
  whatThisTellsYou: {
    title: "यह मिलान क्या बताता है",
    points: [
      {
        heading: "अंकों के वर्ग",
        body: "यह कैलकुलेटर 18 से कम योग को पारंपरिक न्यूनतम से नीचे मानता है, 18–24 को सामान्य स्वीकार्य वर्ग, और 25 या उससे अधिक को मजबूत गुण योग। तारा या ग्रह मैत्री के आधे अंक इन पूर्ण संख्याओं के बीच आ सकते हैं; 24.5 तब तक 18–24 पाठ में रहता है जब तक योग 25 तक न पहुँचे।",
      },
      {
        heading: "नाड़ी",
        body: "नाड़ी 8 अंक की है। यदि दोनों चंद्र एक ही नाड़ी (आदि, मध्य या अन्त्य) में हों, तो यह कूट 0 देता है। यह उपकरण 8 अंक केवल तब लौटाता है जब दोनों चंद्र एक ही निरयण राशि में भी हों। नक्षत्र पद से नाड़ी दोष का निवारण यहाँ नहीं होता।",
      },
      {
        heading: "भकूट",
        body: "भकूट 7 अंक का है। चंद्र राशियों की दूरी 2/12, 5/9 या 6/8 हो तो अंक 0 होते हैं, जब तक दोनों चंद्र राशि के स्वामी एक ही ग्रह न हों या परस्पर मित्र न हों। उस स्थिति में यह उपकरण पूरे 7 अंक देता है।",
      },
      {
        heading: "मंगल दोष",
        body: "मंगल दोष लग्न से निरयण मंगल गिनकर देखा जाता है। भाव 1, 2, 4, 7, 8 और 12 मंगल भाव हैं। जन्म समय और नगर के बिना लग्न अज्ञात रहता है और यह जाँच नहीं चलती। जब कुंडली योग्य हो, तो स्वराशि या उच्च राशि में मंगल जैसे शास्त्रीय निवारण लागू होते हैं।",
      },
      {
        heading: "गण",
        body: "गण (6 अंक) प्रत्येक नक्षत्र को देव, मनुष्य या राक्षस में रखता है। समान गण वाले जोड़े 6 अंक पाते हैं। देव वधू और मनुष्य वर, या इसका उलटा, 5 अंक पाते हैं। अन्य मिश्रित जोड़े कम अंक पाते हैं। ये मिलान तालिकाओं में प्रयुक्त स्वभाव-सूचक नाम हैं।",
      },
      {
        heading: "दस पोरुथम",
        body: "36 गुणों के साथ परिणाम दिन, गण, महेन्द्र, स्त्री दीर्घ, योनि, राशि, राशि अधिपति, वश्य, रज्जु और वेध दिखाता है। तमिल विवाह मिलान में प्रत्येक पोरुथम पास या फेल होता है।",
      },
    ],
  },
  astrologyBehindIt: {
    title: "कुंडली मिलान के पीछे का ज्योतिष",
    paragraphs: [
      "वैदिक मिलान चंद्र पर केंद्रित है क्योंकि चंद्र को मन और विवाह के दैनिक भावनात्मक स्वर के रूप में पढ़ा जाता है। चंद्र 27 नक्षत्रों से गुजरता है, प्रत्येक निरयण राशि चक्र के 13°20' का। अष्टकूट उसी चंद्र स्थिति का उपयोग करता है, पश्चिमी सायन सूर्य राशि का नहीं।",
      "लाहिड़ी अयनांश astronomy-engine पंचांग की सायन देशांतर को निरयण स्थिति में बदलता है। इसीलिए यह पृष्ठ उष्णकटिबंधीय विवाह अनुकूलता अंक से मेल नहीं खाएगा: दोनों उपकरण अलग राशि चक्र और अलग नियम उपयोग करते हैं।",
      "गुण योग एक इनपुट है। परिवार मंगल दोष, पोरुथम, नवमांश और दशा काल भी देखते हैं, जिन्हें यह कैलकुलेटर दोनों कुंडलियाँ भरने के बाद दिखाता है। कम योग तनाव वाले कूट बताता है। यह इस बात का फैसला नहीं है कि दो लोगों को विवाह करना चाहिए या नहीं।",
      "बृहत् पाराशर होरा शास्त्र जैसे शास्त्रीय स्रोत इन मिलान नियमों का वर्णन करते हैं। कुछ निवारणों पर आचार्यों में मतभेद रहता है। यह पृष्ठ कैलकुलेटर में लिखे नियमों का पालन करता है ताकि शिक्षा और परिणाम एक जैसे रहें।",
    ],
  },
};
