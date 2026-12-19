// Hindi labels used by the /hi/ pages.

export const STATE_HI: Record<string, string> = {
  'Andhra Pradesh': 'आंध्र प्रदेश', Assam: 'असम', Bihar: 'बिहार', Chhattisgarh: 'छत्तीसगढ़', Delhi: 'दिल्ली', Goa: 'गोवा',
  Gujarat: 'गुजरात', Haryana: 'हरियाणा', 'Himachal Pradesh': 'हिमाचल प्रदेश', 'Jammu & Kashmir': 'जम्मू और कश्मीर',
  Jharkhand: 'झारखंड', Karnataka: 'कर्नाटक', Kerala: 'केरल', 'Madhya Pradesh': 'मध्य प्रदेश', Maharashtra: 'महाराष्ट्र',
  Meghalaya: 'मेघालय', Odisha: 'ओडिशा', Punjab: 'पंजाब', Rajasthan: 'राजस्थान', Sikkim: 'सिक्किम', 'Tamil Nadu': 'तमिलनाडु',
  Telangana: 'तेलंगाना', Tripura: 'त्रिपुरा', 'Uttar Pradesh': 'उत्तर प्रदेश', Uttarakhand: 'उत्तराखंड', 'West Bengal': 'पश्चिम बंगाल',
  'All India': 'संपूर्ण भारत',
};
export const stateHi = (s: string) => STATE_HI[s] ?? s;

export const DEITY_HI: Record<string, string> = {
  Shiva: 'शिव', Krishna: 'श्रीकृष्ण', Ram: 'श्रीराम', 'Devi Maa': 'देवी माँ', Hanuman: 'हनुमान', Ganesh: 'गणेश',
  'Sai Baba': 'साईं बाबा', Vishnu: 'विष्णु', Other: 'अन्य',
};
export const deityHi = (s: string) => DEITY_HI[s] ?? s;

const AARTI_WORDS: Record<string, string> = {
  Aarti: 'आरती', Sandhya: 'संध्या', Mangla: 'मंगला', Mangala: 'मंगला', Shayan: 'शयन', Shringar: 'श्रृंगार', Darshan: 'दर्शन',
  Bhog: 'भोग', Rajbhog: 'राजभोग', Raj: 'राज', Pratah: 'प्रातः', Kakad: 'काकड़', Shej: 'शेज', Madhyan: 'मध्याह्न', Gwal: 'ग्वाल',
  Naivedya: 'नैवेद्य', Sapt: 'सप्त', Rishi: 'ऋषि', Bhasma: 'भस्म', Dadhyodak: 'दध्योदक', Utthapan: 'उत्थापन', Dhoop: 'धूप',
};
export const aartiHi = (name: string) => name.replace(/[A-Za-z]+/g, (w) => AARTI_WORDS[w] ?? w);

// "04:00" → "सुबह 4:00"
export const timeHi = (hm: string) => {
  const [h, m] = hm.split(':').map(Number);
  const part = h < 4 ? 'रात' : h < 12 ? 'सुबह' : h < 16 ? 'दोपहर' : h < 20 ? 'शाम' : 'रात';
  return `${part} ${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')}`;
};

export const TYPE_HI: Record<string, string> = {
  'Temple story': 'मंदिर कथा', 'Vrat katha': 'व्रत कथा', 'Festival story': 'पर्व कथा', 'Deity story': 'देव कथा',
};
export const KIND_HI: Record<string, string> = {
  Purana: 'पुराण', Itihasa: 'इतिहास', 'Later Ramayana': 'परवर्ती रामायण', Folk: 'लोक परंपरा', Regional: 'क्षेत्रीय परंपरा',
  Jain: 'जैन', Buddhist: 'बौद्ध', Other: 'अन्य',
};

export const SOURCE_HI: Record<string, string> = {
  'Shiva Purana': 'शिव पुराण', Mahabharata: 'महाभारत', 'Bhagavata Purana': 'भागवत पुराण', 'Valmiki Ramayana': 'वाल्मीकि रामायण',
  'Temple tradition': 'मंदिर परंपरा', 'Regional claims': 'क्षेत्रीय दावे', 'Jammu folk tradition': 'जम्मू की लोक परंपरा', Harivamsha: 'हरिवंश',
  'Garhwal tradition': 'गढ़वाल परंपरा', 'Folk vrat katha': 'लोक व्रत कथा', 'Folk tradition': 'लोक परंपरा', 'Bhavishya Purana': 'भविष्य पुराण',
  'Vishnu tradition': 'वैष्णव परंपरा', 'Vishnu Purana and Bhagavata Purana': 'विष्णु पुराण और भागवत पुराण', 'Vat Savitri tradition': 'वट सावित्री परंपरा',
  'Varaha Purana': 'वराह पुराण', 'Ujjain tradition': 'उज्जैन की परंपरा', 'Temple history': 'मंदिर का इतिहास', 'Tantric lists and regional tradition': 'तांत्रिक सूचियाँ और क्षेत्रीय परंपरा',
  'Tamil tradition': 'तमिल परंपरा', 'Tamil temple tradition': 'तमिल मंदिर परंपरा', 'Srisailam tradition': 'श्रीशैलम की परंपरा',
  'Skanda Purana and later Ramayanas': 'स्कंद पुराण और परवर्ती रामायण', 'Skanda Purana and Odia tradition': 'स्कंद पुराण और ओड़िया परंपरा', 'Skanda Purana': 'स्कंद पुराण',
  'Sikh tradition': 'सिख परंपरा', 'Shrine tradition': 'श्राइन की परंपरा', 'Sarala Mahabharata tradition': 'सरला महाभारत परंपरा', 'Sahyadri tradition': 'सह्याद्रि की परंपरा',
  'Regional tradition': 'क्षेत्रीय परंपरा', 'Ramayana tradition': 'रामायण परंपरा', 'Pushtimarg tradition': 'पुष्टिमार्ग परंपरा', 'Puranic tradition': 'पौराणिक परंपरा',
  'Popular tradition': 'लोक प्रचलित परंपरा', 'Paumachariyam of Vimalasuri': 'विमलसूरि का पउमचरियं', 'Pandava tradition': 'पांडव परंपरा', 'Panch Kedar tradition': 'पंचकेदार परंपरा',
  'Padma Purana': 'पद्म पुराण', 'Odia tradition': 'ओड़िया परंपरा', 'Nashik tradition': 'नासिक की परंपरा', 'Narmada tradition': 'नर्मदा परंपरा', 'Mandhata tradition': 'मांधाता परंपरा',
  'Mahabharata-linked tradition': 'महाभारत से जुड़ी परंपरा', 'Mahabharata tradition': 'महाभारत परंपरा', 'Local tradition, Neelkanth Mahadev': 'स्थानीय परंपरा, नीलकंठ महादेव',
  'Local shrine traditions': 'स्थानीय मंदिर परंपराएँ', 'Linga Purana': 'लिंग पुराण', 'Lakshmi tradition': 'लक्ष्मी परंपरा', 'Kashi tradition': 'काशी परंपरा', 'Kalpa Sutra': 'कल्पसूत्र',
  'Harivamsha Purana of Jinasena': 'जिनसेन का हरिवंश पुराण', 'Gokarna tradition': 'गोकर्ण परंपरा', 'Garhwal folk tradition': 'गढ़वाली लोक परंपरा', 'Folk tradition of Shravan': 'श्रावण की लोक परंपरा',
  'Ellora tradition': 'एलोरा परंपरा', 'Ekadashi tradition': 'एकादशी परंपरा', 'Devi Bhagavata and Kalika Purana': 'देवी भागवत और कालिका पुराण', 'Deoghar tradition': 'देवघर परंपरा',
  'Dakor tradition': 'डाकोर परंपरा', 'Chapters 3 and 4': 'अध्याय 3 और 4', 'Chapter 5': 'अध्याय 5', 'Chapter 2': 'अध्याय 2', 'Braj tradition': 'ब्रज परंपरा',
  'Brahmavaivarta Purana': 'ब्रह्मवैवर्त पुराण', 'Brahma Purana': 'ब्रह्म पुराण', 'Bhagavata Purana and Harivamsha': 'भागवत पुराण और हरिवंश', 'Bengal tradition': 'बंगाल की परंपरा',
  'Aundha Nagnath tradition': 'औंढा नागनाथ परंपरा', 'Arunachala tradition': 'अरुणाचल परंपरा', 'Ananda Ramayana and popular tradition': 'आनंद रामायण और लोक परंपरा',
  'Jain Ramayana, in Prakrit': 'जैन रामायण, प्राकृत में',
};
export const sourceHi = (s: string) => SOURCE_HI[s] ?? s;

export const GROUP_HI: Record<string, string> = { '12 Jyotirlingas': 'बारह ज्योतिर्लिंग', 'Char Dham': 'चार धाम', 'Rajasthan Dhams': 'राजस्थान के धाम' };
export const groupHi = (g: string) => GROUP_HI[g] ?? g;
