// Canonical scriptures that temples and stories cite. Each temple's free-text `scriptures`
// entries and each story's `versions[].source` are matched to these by pattern, so one
// page per scripture can list every temple and story that draws on it.
import { getCollection } from 'astro:content';

export type Scripture = {
  slug: string; name: string; name_hi: string; kind: 'Purana' | 'Itihasa' | 'Hymn' | 'Tantra' | 'Bhakti' | 'Jain';
  about: string; about_hi: string; match: RegExp;
};

export const KINDS: Record<Scripture['kind'], { en: string; hi: string }> = {
  Purana: { en: 'Puranas', hi: 'पुराण' },
  Itihasa: { en: 'Epics (Itihasa)', hi: 'इतिहास ग्रंथ' },
  Hymn: { en: 'Hymns & stotras', hi: 'स्तोत्र और स्तुति' },
  Tantra: { en: 'Tantras', hi: 'तंत्र ग्रंथ' },
  Bhakti: { en: 'Saints, bhakti poetry & Tamil classics', hi: 'संत वाणी, भक्ति काव्य और तमिल ग्रंथ' },
  Jain: { en: 'Jain scriptures', hi: 'जैन ग्रंथ' },
};

export const SCRIPTURES: Scripture[] = [
  { slug: 'shiva-purana', name: 'Shiva Purana', name_hi: 'शिव पुराण', kind: 'Purana', match: /shiva purana|vaidyanath tradition|atmalinga/i,
    about: 'The Purana of Lord Shiva. Its Koti Rudra Samhita tells how each of the twelve Jyotirlingas appeared, and other books tell of Sati, Parvati, Ganesha and Kartikeya.',
    about_hi: 'भगवान शिव का पुराण। इसकी कोटि रुद्र संहिता में बारह ज्योतिर्लिंगों के प्रकट होने की कथाएँ हैं, और अन्य भागों में सती, पार्वती, गणेश और कार्तिकेय की कथाएँ।' },
  { slug: 'skanda-purana', name: 'Skanda Purana', name_hi: 'स्कंद पुराण', kind: 'Purana', match: /skanda purana|kashi khanda|kedar khanda|sahyadri khanda|avanti khanda|reva khanda|halasya mahatmya|arunachala mahatmya|ayodhya mahatmya|pandurang mahatmya|tulja bhavani mahatmya/i,
    about: 'The largest Purana. Most of it is made of mahatmyas, books in praise of holy places such as Kashi, Kedar, Avanti (Ujjain), Prabhas and Puri. Many temple legends come from it.',
    about_hi: 'सबसे बड़ा पुराण। इसका अधिकांश भाग माहात्म्यों का है, यानी काशी, केदार, अवंती (उज्जैन), प्रभास और पुरी जैसे तीर्थों की महिमा। अनेक मंदिरों की कथाएँ इसी से आती हैं।' },
  { slug: 'bhagavata-purana', name: 'Bhagavata Purana', name_hi: 'श्रीमद्भागवत पुराण', kind: 'Purana', match: /(?<!devi )bhagavata purana|shrimad bhagavat|samudra manthan/i,
    about: 'The Purana of Vishnu\'s avatars. Its tenth book (Skandha 10) tells the life of Krishna in Mathura, Vrindavan and Dwarka, and it is the main source for Krishna temples.',
    about_hi: 'विष्णु के अवतारों का पुराण। इसके दशम स्कंध में मथुरा, वृंदावन और द्वारका में श्रीकृष्ण का जीवन वर्णित है, और यह कृष्ण मंदिरों का मुख्य आधार है।' },
  { slug: 'devi-bhagavata-purana', name: 'Devi Bhagavata Purana', name_hi: 'देवी भागवत पुराण', kind: 'Purana', match: /devi bhagavata/i,
    about: 'A Purana that praises the Goddess as the highest power. It tells of the Shakti Peethas, the forms of Devi and how she defeats demons.',
    about_hi: 'देवी को सर्वोच्च शक्ति मानने वाला पुराण। इसमें शक्तिपीठों, देवी के रूपों और असुरों पर उनकी विजय की कथाएँ हैं।' },
  { slug: 'markandeya-purana', name: 'Markandeya Purana & Devi Mahatmya', name_hi: 'मार्कंडेय पुराण और देवी माहात्म्य', kind: 'Purana', match: /markandeya|devi mahatmya|durga saptashati|raktabija/i,
    about: 'The Markandeya Purana contains the Devi Mahatmya, also called the Durga Saptashati: 700 verses on Durga\'s battles with Mahishasura, Shumbha-Nishumbha and Raktabija, read in every Navratri.',
    about_hi: 'मार्कंडेय पुराण में देवी माहात्म्य है, जिसे दुर्गा सप्तशती भी कहते हैं: महिषासुर, शुंभ-निशुंभ और रक्तबीज से देवी दुर्गा के युद्ध के 700 श्लोक, जिनका पाठ हर नवरात्रि में होता है।' },
  { slug: 'padma-purana', name: 'Padma Purana', name_hi: 'पद्म पुराण', kind: 'Purana', match: /padma purana/i,
    about: 'A large Vaishnava Purana. It praises tirthas such as Pushkar, tells the glory of Ekadashi vrats and holds many stories of devotion.',
    about_hi: 'एक बड़ा वैष्णव पुराण। इसमें पुष्कर जैसे तीर्थों की महिमा, एकादशी व्रतों का माहात्म्य और भक्ति की अनेक कथाएँ हैं।' },
  { slug: 'vishnu-purana', name: 'Vishnu Purana', name_hi: 'विष्णु पुराण', kind: 'Purana', match: /vishnu purana/i,
    about: 'One of the oldest Puranas, about Vishnu, creation, the ages of the world and the early life of Krishna and Prahlada.',
    about_hi: 'सबसे पुराने पुराणों में से एक, जिसमें विष्णु, सृष्टि, युगों और कृष्ण तथा प्रह्लाद के प्रारंभिक जीवन का वर्णन है।' },
  { slug: 'brahma-purana', name: 'Brahma Purana', name_hi: 'ब्रह्म पुराण', kind: 'Purana', match: /brahma purana|gautami mahatmya/i,
    about: 'Listed first among the 18 Puranas. Its Gautami Mahatmya praises the Godavari and the tirthas on its banks, including Trimbakeshwar.',
    about_hi: '18 पुराणों में पहला। इसका गौतमी माहात्म्य गोदावरी और उसके तट के तीर्थों, जिनमें त्र्यंबकेश्वर भी है, की महिमा बताता है।' },
  { slug: 'brahmanda-purana', name: 'Brahmanda Purana', name_hi: 'ब्रह्मांड पुराण', kind: 'Purana', match: /brahmanda purana|lalitopakhyana|ranga mahatmya/i,
    about: 'The Purana of the cosmic egg. It contains the Lalitopakhyana, the story of Goddess Lalita Tripurasundari, and the Lalita Sahasranama.',
    about_hi: 'ब्रह्मांड का पुराण। इसमें ललितोपाख्यान, यानी देवी ललिता त्रिपुरसुंदरी की कथा, और ललिता सहस्रनाम है।' },
  { slug: 'kalika-purana', name: 'Kalika Purana', name_hi: 'कालिका पुराण', kind: 'Purana', match: /kalika purana/i,
    about: 'An upapurana of the Goddess, linked closely with Kamakhya in Assam and the story of Sati\'s body and the Shakti Peethas.',
    about_hi: 'देवी का एक उपपुराण, जिसका असम के कामाख्या और सती के शरीर तथा शक्तिपीठों की कथा से गहरा संबंध है।' },
  { slug: 'bhavishya-purana', name: 'Bhavishya Purana', name_hi: 'भविष्य पुराण', kind: 'Purana', match: /bhavishya|bhavishyottara/i,
    about: 'The Purana "of the future". It has many vrat kathas and the stories of Surya worship and of several temples.',
    about_hi: '"भविष्य" का पुराण। इसमें अनेक व्रत कथाएँ, सूर्य उपासना और कई मंदिरों की कथाएँ हैं।' },
  { slug: 'ganesha-purana', name: 'Ganesha & Mudgala Puranas', name_hi: 'गणेश और मुद्गल पुराण', kind: 'Purana', match: /ganesha purana|mudgala purana/i,
    about: 'Two upapuranas of Lord Ganesha. They tell of his avatars and of the eight Ashtavinayak shrines in Maharashtra.',
    about_hi: 'भगवान गणेश के दो उपपुराण। इनमें उनके अवतारों और महाराष्ट्र के अष्टविनायक तीर्थों की कथाएँ हैं।' },
  { slug: 'narada-purana', name: 'Narada Purana', name_hi: 'नारद पुराण', kind: 'Purana', match: /narada purana/i,
    about: 'A Vaishnava Purana told by sage Narada, with sections on vrats, tirthas and the glory of devotion.',
    about_hi: 'नारद मुनि द्वारा कहा गया वैष्णव पुराण, जिसमें व्रतों, तीर्थों और भक्ति की महिमा के खंड हैं।' },
  { slug: 'varaha-purana', name: 'Varaha Purana', name_hi: 'वराह पुराण', kind: 'Purana', match: /varaha purana|venkatachala/i,
    about: 'The Purana told by Vishnu as the boar Varaha. Tradition links it with Tirumala, where Varaha Swamy is worshipped before Lord Venkateswara.',
    about_hi: 'वराह अवतार में विष्णु द्वारा कहा गया पुराण। परंपरा इसे तिरुमला से जोड़ती है, जहाँ भगवान वेंकटेश्वर से पहले वराह स्वामी की पूजा होती है।' },
  { slug: 'vayu-purana', name: 'Vayu Purana', name_hi: 'वायु पुराण', kind: 'Purana', match: /vayu purana/i,
    about: 'One of the old Puranas. Its Gaya Mahatmya is the main text on Gaya and the shraddha offered there for ancestors.',
    about_hi: 'पुराने पुराणों में से एक। इसका गया माहात्म्य गया और वहाँ पितरों के लिए किए जाने वाले श्राद्ध का मुख्य ग्रंथ है।' },
  { slug: 'other-puranas', name: 'Garuda, Matsya, Vamana, Narasimha & Samba Puranas', name_hi: 'गरुड़, मत्स्य, वामन, नृसिंह और सांब पुराण', kind: 'Purana', match: /garuda purana|matsya purana|vamana purana|narasimha purana|samba purana/i,
    about: 'Smaller groups of temples draw on these Puranas: the Garuda Purana on tirthas and rites for the dead, the Matsya and Vamana on Vishnu\'s avatars, the Narasimha on Narasimha shrines and the Samba on Surya temples such as Konark.',
    about_hi: 'कुछ मंदिर इन पुराणों पर आधारित हैं: गरुड़ पुराण तीर्थों और मृत्यु संस्कारों पर, मत्स्य और वामन विष्णु के अवतारों पर, नृसिंह पुराण नृसिंह तीर्थों पर और सांब पुराण कोणार्क जैसे सूर्य मंदिरों पर।' },
  { slug: 'mahabharata', name: 'Mahabharata', name_hi: 'महाभारत', kind: 'Itihasa', match: /mahabharata|barbarika|kiratarjuniya/i,
    about: 'The great epic of the Pandavas and Kauravas, compiled by Vyasa. Its Vana Parva lists many tirthas visited by the Pandavas, and many temples trace their founding to them.',
    about_hi: 'व्यास द्वारा रचित पांडवों और कौरवों का महाकाव्य। इसके वन पर्व में पांडवों द्वारा देखे गए अनेक तीर्थों का वर्णन है, और कई मंदिर अपनी स्थापना उन्हीं से जोड़ते हैं।' },
  { slug: 'harivamsha', name: 'Harivamsha', name_hi: 'हरिवंश', kind: 'Itihasa', match: /harivamsha/i,
    about: 'The appendix to the Mahabharata that tells the family and life of Krishna, from his birth in Mathura to Dwarka.',
    about_hi: 'महाभारत का परिशिष्ट, जिसमें श्रीकृष्ण के वंश और मथुरा में जन्म से द्वारका तक उनके जीवन का वर्णन है।' },
  { slug: 'bhagavad-gita', name: 'Bhagavad Gita', name_hi: 'श्रीमद्भगवद्गीता', kind: 'Itihasa', match: /bhagavad gita/i,
    about: 'Krishna\'s teaching to Arjuna on the field of Kurukshetra, 700 verses in the Bhishma Parva of the Mahabharata.',
    about_hi: 'कुरुक्षेत्र के मैदान में अर्जुन को श्रीकृष्ण का उपदेश, महाभारत के भीष्म पर्व के 700 श्लोक।' },
  { slug: 'valmiki-ramayana', name: 'Valmiki Ramayana', name_hi: 'वाल्मीकि रामायण', kind: 'Itihasa', match: /valmiki ramayana|ramayana tradition|ramayana –|setu mahatmya|lava and kusha/i,
    about: 'The first telling of the life of Rama, by sage Valmiki, in seven kandas. Temples from Ayodhya to Rameswaram trace their stories to it.',
    about_hi: 'महर्षि वाल्मीकि द्वारा सात कांडों में लिखी गई श्रीराम के जीवन की पहली कथा। अयोध्या से रामेश्वरम तक के मंदिर अपनी कथाएँ इससे जोड़ते हैं।' },
  { slug: 'ramcharitmanas', name: 'Ramcharitmanas & Hanuman Chalisa', name_hi: 'रामचरितमानस और हनुमान चालीसा', kind: 'Bhakti', match: /ramcharitmanas|hanuman chalisa|sankat mochan/i,
    about: 'Goswami Tulsidas\'s retelling of the Ramayana in Awadhi (16th century), and his Hanuman Chalisa. They are the scriptures most read at Rama and Hanuman temples in North India.',
    about_hi: 'गोस्वामी तुलसीदास (16वीं सदी) की अवधी में रामकथा और उनकी हनुमान चालीसा। उत्तर भारत के राम और हनुमान मंदिरों में सबसे अधिक इन्हीं का पाठ होता है।' },
  { slug: 'dwadasha-jyotirlinga-stotram', name: 'Dwadasha Jyotirlinga Stotram', name_hi: 'द्वादश ज्योतिर्लिंग स्तोत्र', kind: 'Hymn', match: /jyotirlinga stotram/i,
    about: 'The short hymn that names the twelve Jyotirlingas, from Somnath in Saurashtra to Ghrishneshwar. Reciting it is said to wash away the sins of seven lives.',
    about_hi: 'वह छोटा स्तोत्र जिसमें सौराष्ट्र के सोमनाथ से घृष्णेश्वर तक बारह ज्योतिर्लिंगों के नाम हैं। कहते हैं इसके पाठ से सात जन्मों के पाप धुल जाते हैं।' },
  { slug: 'ganapati-atharvashirsha', name: 'Ganapati Atharvashirsha', name_hi: 'गणपति अथर्वशीर्ष', kind: 'Hymn', match: /atharvashirsha/i,
    about: 'A short Upanishad in praise of Ganesha as the supreme Brahman, recited at Ganesh temples and during Ganesh Chaturthi.',
    about_hi: 'गणेश को परब्रह्म बताने वाला एक छोटा उपनिषद, जिसका पाठ गणेश मंदिरों में और गणेश चतुर्थी पर होता है।' },
  { slug: 'peetha-nirnaya-tantra', name: 'Peetha Nirnaya & other Shakta Tantras', name_hi: 'पीठ निर्णय तंत्र और अन्य शाक्त तंत्र', kind: 'Tantra', match: /peetha nirnaya|tara tantra|yogini tantra|pranatoshini|chhinnamasta tantra|bagalamukhi tantra/i,
    about: 'Shakta texts that list the Shakti Peethas, where parts of Sati\'s body fell, and name the form of the Goddess and her guardian Bhairava at each.',
    about_hi: 'शाक्त ग्रंथ जिनमें उन शक्तिपीठों की सूची है जहाँ सती के अंग गिरे, और हर पीठ की देवी और उनके रक्षक भैरव के नाम हैं।' },
  { slug: 'tevaram', name: 'Tevaram & Tamil Shaiva hymns', name_hi: 'तेवारम और तमिल शैव स्तुतियाँ', kind: 'Bhakti', match: /tevaram|thiruvasagam|periya puranam|thiruvilaiyadal|tiruppugazh|thirumurugatrupadai/i,
    about: 'Tamil hymns of the Nayanar saints (7th–9th century) and later works such as the Periya Puranam and Tiruppugazh. A temple praised in the Tevaram is called a Paadal Petra Sthalam.',
    about_hi: 'नायनार संतों (7वीं–9वीं सदी) की तमिल स्तुतियाँ और पेरिय पुराणम्, तिरुप्पुगळ जैसे बाद के ग्रंथ। तेवारम में गाए गए मंदिर को पाडल पेट्र स्थलम् कहते हैं।' },
  { slug: 'divya-prabandham', name: 'Divya Prabandham of the Alvars', name_hi: 'आळवारों का दिव्य प्रबंधम्', kind: 'Bhakti', match: /divya prabandham/i,
    about: 'The 4,000 Tamil hymns of the twelve Alvar saints to Vishnu. The 108 temples they sang of are the Divya Desams, led by Srirangam.',
    about_hi: 'बारह आळवार संतों द्वारा विष्णु के लिए गाए गए 4,000 तमिल पद। जिन 108 मंदिरों का उन्होंने गान किया वे दिव्य देशम् हैं, जिनमें श्रीरंगम प्रमुख है।' },
  { slug: 'brahma-vaivarta-purana', name: 'Brahma Vaivarta Purana', name_hi: 'ब्रह्मवैवर्त पुराण', kind: 'Purana', match: /brahma vaivarta/i,
    about: 'A Purana centred on Krishna and Radha. Its Krishna Janma Khanda is the main Puranic source for Radha, who is barely named in the older texts.',
    about_hi: 'श्रीकृष्ण और राधा पर केंद्रित पुराण। इसका कृष्ण जन्म खंड राधा का मुख्य पौराणिक स्रोत है, जिनका पुराने ग्रंथों में कम ही नाम आता है।' },
  { slug: 'chaitanya-charitamrita', name: 'Chaitanya Charitamrita & Gaudiya texts', name_hi: 'चैतन्य चरितामृत और गौड़ीय ग्रंथ', kind: 'Bhakti', match: /chaitanya|bhakti-ratnakara|gaudiya/i,
    about: 'Krishnadasa Kaviraja\'s 16th-century life of Chaitanya Mahaprabhu, in Bengali, and related Gaudiya Vaishnava works. They tell how Chaitanya\'s followers recovered the lost holy places and images of Vrindavan.',
    about_hi: 'कृष्णदास कविराज द्वारा 16वीं सदी में बांग्ला में लिखा चैतन्य महाप्रभु का जीवन चरित, और अन्य गौड़ीय वैष्णव ग्रंथ। इनमें बताया गया है कि चैतन्य के अनुयायियों ने वृंदावन के खोए तीर्थ और विग्रह कैसे फिर से खोजे।' },
  { slug: 'marathi-sants', name: 'Dnyaneshwari & abhangs of the Marathi sants', name_hi: 'ज्ञानेश्वरी और मराठी संतों के अभंग', kind: 'Bhakti', match: /dnyaneshwari|abhang|marathi devotional/i,
    about: 'Sant Dnyaneshwar\'s Marathi commentary on the Gita (13th century) and the abhangs of Namdev, Eknath and Tukaram, sung by the Warkaris on the way to Pandharpur.',
    about_hi: 'संत ज्ञानेश्वर की गीता पर मराठी टीका (13वीं सदी) और नामदेव, एकनाथ तथा तुकाराम के अभंग, जिन्हें वारकरी पंढरपुर की यात्रा में गाते हैं।' },
  { slug: 'swaminarayan-scriptures', name: 'Vachanamrut & Shikshapatri', name_hi: 'वचनामृत और शिक्षापत्री', kind: 'Bhakti', match: /vachanamrut|shikshapatri/i,
    about: 'The two main scriptures of the Swaminarayan sampradaya: the Vachanamrut, Bhagwan Swaminarayan\'s recorded discourses, and the Shikshapatri, his 212 verses of daily guidance written at Vadtal in 1826.',
    about_hi: 'स्वामिनारायण संप्रदाय के दो मुख्य ग्रंथ: वचनामृत, भगवान स्वामिनारायण के प्रवचनों का संग्रह, और शिक्षापत्री, 1826 में वडताल में लिखे उनके 212 श्लोक।' },
  { slug: 'silappatikaram', name: 'Silappatikaram', name_hi: 'शिलप्पधिकारम्', kind: 'Bhakti', match: /silappatikaram/i,
    about: 'The Tamil epic of Kannagi, whose husband Kovalan was wrongly executed in Madurai. Temples in Tamil Nadu and Kerala worship her as a goddess of chastity and justice.',
    about_hi: 'कण्णगी का तमिल महाकाव्य, जिनके पति कोवलन को मदुरै में अन्याय से मृत्युदंड दिया गया। तमिलनाडु और केरल के मंदिरों में उन्हें पतिव्रता और न्याय की देवी के रूप में पूजा जाता है।' },
  { slug: 'jain-scriptures', name: 'Kalpa Sutra & Jain Puranas', name_hi: 'कल्पसूत्र और जैन पुराण', kind: 'Jain', match: /kalpa sutra|adi purana|jain\)/i,
    about: 'The Kalpa Sutra tells the lives of the Tirthankaras, read aloud during Paryushan, and Jinasena\'s Adi Purana tells of Rishabhadeva and his son Bahubali.',
    about_hi: 'कल्पसूत्र में तीर्थंकरों के जीवन का वर्णन है, जिसका पर्युषण में पाठ होता है, और जिनसेन के आदि पुराण में ऋषभदेव और उनके पुत्र बाहुबली की कथा है।' },
];

export const bySlug = Object.fromEntries(SCRIPTURES.map((s) => [s.slug, s]));

/** Which canonical scriptures a free-text citation refers to. */
export function matchCitation(text: string): Scripture[] {
  return SCRIPTURES.filter((s) => s.match.test(text));
}

/** All published temples and stories, grouped by scripture slug, with the exact citation text kept. */
export async function scriptureIndex() {
  const temples = await getCollection('temples', ({ data }) => data.published !== false);
  const stories = await getCollection('stories', ({ data }) => data.published);
  const idx: Record<string, { temples: { t: (typeof temples)[number]; cite: string }[]; stories: { s: (typeof stories)[number]; cite: string }[] }> = {};
  for (const s of SCRIPTURES) idx[s.slug] = { temples: [], stories: [] };
  for (const t of temples) {
    const seen = new Set<string>();
    for (const c of t.data.scriptures) for (const s of matchCitation(c)) {
      if (seen.has(s.slug)) continue; seen.add(s.slug); idx[s.slug].temples.push({ t, cite: c });
    }
  }
  for (const st of stories) {
    const seen = new Set<string>();
    const cites = [...st.data.versions.map((v) => v.source), ...(st.data.source ? st.data.source.split('·').map((x) => x.trim()) : [])];
    for (const c of cites) for (const s of matchCitation(c)) {
      if (seen.has(s.slug)) continue; seen.add(s.slug); idx[s.slug].stories.push({ s: st, cite: c });
    }
  }
  return idx;
}

/** Scripture slugs a story or temple draws on. */
export const storyScriptures = (st: { data: { versions: { source: string }[]; source?: string } }) =>
  [...new Set([...st.data.versions.map((v) => v.source), ...(st.data.source ? st.data.source.split('·') : [])].flatMap((c) => matchCitation(c).map((s) => s.slug)))];
export const templeScriptures = (t: { data: { scriptures: string[] } }) => [...new Set(t.data.scriptures.flatMap((c) => matchCitation(c).map((s) => s.slug)))];
