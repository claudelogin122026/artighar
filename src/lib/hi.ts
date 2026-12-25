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
  Evening: 'सायं', Maha: 'महा', Pooja: 'पूजा', Puja: 'पूजा', Ratri: 'रात्रि', Ushakala: 'उषःकाल', Uchikala: 'उच्चिकाल', Sayaraksha: 'सायंरक्षा', Go: 'गो', Suprabhatam: 'सुप्रभातम्', Maa: 'माँ', Dhumavati: 'धूमावती', Bhupali: 'भूपाली', '&': 'व',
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

// ---- Calendar in Hindi ----
const MONTH_HI = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
const WD_HI = ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
export const monthHi = (m: number) => MONTH_HI[m];
export const longDateHi = (s: string) => { const d = new Date(s + 'T00:00:00Z'); return `${WD_HI[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTH_HI[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
export const shortDateHi = (s: string) => { const d = new Date(s + 'T00:00:00Z'); return `${d.getUTCDate()} ${MONTH_HI[d.getUTCMonth()]}`; };

const LUNAR_HI: Record<string, string> = { Chaitra: 'चैत्र', Vaishakha: 'वैशाख', Vaishakh: 'वैशाख', Jyeshtha: 'ज्येष्ठ', Ashadha: 'आषाढ़', Shravana: 'श्रावण', Shravan: 'श्रावण', Bhadrapada: 'भाद्रपद', Ashwin: 'आश्विन', Kartik: 'कार्तिक', Margashirsha: 'मार्गशीर्ष', Paush: 'पौष', Magh: 'माघ', Phalgun: 'फाल्गुन' };
const RASHI_HI: Record<string, string> = { Mesha: 'मेष', Vrishabha: 'वृषभ', Mithuna: 'मिथुन', Karka: 'कर्क', Simha: 'सिंह', Kanya: 'कन्या', Tula: 'तुला', Vrishchika: 'वृश्चिक', Dhanu: 'धनु', Makara: 'मकर', Kumbha: 'कुंभ', Meena: 'मीन' };
const SUB_HI: Record<string, string> = {
  'Shukla Trayodashi · evening Shiva puja': 'शुक्ल त्रयोदशी · संध्या शिव पूजा', 'Krishna Trayodashi · evening Shiva puja': 'कृष्ण त्रयोदशी · संध्या शिव पूजा',
  'Full moon · Satyanarayan katha, snan & daan': 'पूर्णिमा · सत्यनारायण कथा, स्नान और दान', 'New moon · tarpan for ancestors': 'अमावस्या · पितरों का तर्पण',
  'Krishna Chaturdashi · night worship of Shiva': 'कृष्ण चतुर्दशी · रात्रि में शिव पूजा', 'Sun enters Makara · Uttarayan, til-gud, kite flying, Ganga snan': 'सूर्य का मकर में प्रवेश · उत्तरायण, तिल-गुड़, पतंग, गंगा स्नान',
  'Saraswati Puja · start of spring': 'सरस्वती पूजा · वसंत का आरंभ', 'Night-long worship of Shiva · four prahar puja': 'रात भर शिव पूजा · चार प्रहर की पूजा',
  'Bonfire on Phalgun Purnima evening': 'फाल्गुन पूर्णिमा की शाम होलिका दहन', 'Festival of colours': 'रंगों का पर्व', 'Hindu new year · Vikram Samvat begins': 'हिंदू नववर्ष · विक्रम संवत आरंभ',
  'Birth of Shri Ram at noon': 'मध्याह्न में श्री राम का जन्म', 'Chaitra Purnima · birth of Hanuman': 'चैत्र पूर्णिमा · हनुमान जन्म',
  'Solar new year in many regions · Baisakhi, Vishu, Puthandu, Pohela Boishakh': 'कई क्षेत्रों में सौर नववर्ष · बैसाखी, विशु, पुथांडु, पोहेला बोइशाख',
  'Most auspicious day for new beginnings · Char Dham doors open': 'नए कार्यों के लिए सबसे शुभ दिन · चार धाम के कपाट खुलते हैं', 'Vaishakh Purnima': 'वैशाख पूर्णिमा',
  'Descent of Maa Ganga to earth': 'माँ गंगा का धरती पर अवतरण', 'Chariot festival at Puri': 'पुरी की रथयात्रा', 'Vyasa Purnima · honour your guru': 'व्यास पूर्णिमा · गुरु का सम्मान',
  'Shravan Shukla Tritiya · swings and green': 'श्रावण शुक्ल तृतीया · झूले और हरियाली', 'Worship of the serpent deities': 'नाग देवताओं की पूजा',
  'Shravan Purnima · check Bhadra kaal for rakhi muhurat': 'श्रावण पूर्णिमा · राखी के मुहूर्त के लिए भद्रा काल देखें', 'Midnight birth of Shri Krishna': 'आधी रात श्री कृष्ण का जन्म',
  'Ganeshotsav begins · 10 days': 'गणेशोत्सव आरंभ · 10 दिन', 'Birth of Shri Radha': 'श्री राधा का जन्म', 'Ganesh visarjan': 'गणेश विसर्जन', 'Last day of Pitru Paksha': 'पितृ पक्ष का अंतिम दिन',
  'Ghatasthapana · nine nights of the Goddess': 'घटस्थापना · देवी की नौ रातें', 'Maha Ashtami · kanya pujan': 'महाअष्टमी · कन्या पूजन', 'Victory of good over evil': 'बुराई पर अच्छाई की जीत',
  'Kheer under the full moon': 'चाँदनी में खीर', 'Fast for husbands · moonrise puja': 'पति के लिए व्रत · चंद्रोदय पर पूजा', 'Dhanvantari and Lakshmi-Kubera puja': 'धन्वंतरि और लक्ष्मी-कुबेर पूजा',
  'Lakshmi-Ganesh puja in pradosh kaal': 'प्रदोष काल में लक्ष्मी-गणेश पूजा', 'Annakut offering to Shri Krishna': 'श्री कृष्ण को अन्नकूट', 'Yama Dwitiya': 'यम द्वितीया',
  'Evening arghya to the setting sun': 'डूबते सूर्य को संध्या अर्घ्य', 'Ganga snan, Dev Deepawali at Kashi': 'गंगा स्नान, काशी में देव दीपावली', 'Wedding of Sita and Ram': 'सीता-राम विवाह',
  'Day the Bhagavad Gita was spoken': 'भगवद्गीता के उपदेश का दिन', 'Birth of Lord Dattatreya': 'भगवान दत्तात्रेय का जन्म',
};
export const subHi = (s: string) => {
  if (SUB_HI[s]) return SUB_HI[s];
  let m = s.match(/^(Krishna|Shukla) Ekadashi, (Adhik )?(\w+)$/);
  if (m) return `${m[2] ? 'अधिक ' : ''}${LUNAR_HI[m[3]] ?? m[3]} ${m[1] === 'Krishna' ? 'कृष्ण' : 'शुक्ल'} एकादशी`;
  m = s.match(/^Sun enters (\w+)$/);
  if (m) return `सूर्य का ${RASHI_HI[m[1]] ?? m[1]} राशि में प्रवेश`;
  return s;
};
export const CAL_TYPE_HI: Record<string, string> = { festival: 'त्योहार', ekadashi: 'एकादशी', purnima: 'पूर्णिमा', amavasya: 'अमावस्या', sankranti: 'संक्रांति', vrat: 'व्रत' };

const PLACE_HI: Record<string, string> = {
  Ambaji: 'अंबाजी', Banaskantha: 'बनासकांठा', Amritsar: 'अमृतसर', Anantnag: 'अनंतनाग', Ganderbal: 'गांदरबल', Ayodhya: 'अयोध्या', Badrinath: 'बद्रीनाथ', Chamoli: 'चमोली',
  Baijnath: 'बैजनाथ', Kangra: 'कांगड़ा', Belur: 'बेलूर', Howrah: 'हावड़ा', 'Bet Dwarka': 'बेट द्वारका', Okha: 'ओखा', Bhadrachalam: 'भद्राचलम', 'Bhadradri Kothagudem': 'भद्राद्री कोठागुडेम',
  Bhimashankar: 'भीमाशंकर', Pune: 'पुणे', Bhubaneswar: 'भुवनेश्वर', 'Bodh Gaya': 'बोधगया', 'Chamundi Hill': 'चामुंडी पहाड़ी', Mysuru: 'मैसूरु', Chidambaram: 'चिदंबरम', Cuddalore: 'कडलूर',
  Chintpurni: 'चिंतपूर्णी', Una: 'ऊना', Chottanikkara: 'चोट्टानिक्कारा', Ernakulam: 'एर्नाकुलम', Daarukavanam: 'दारुकावनम्', 'near Dwarka': 'द्वारका के पास', Dakor: 'डाकोर', Kheda: 'खेड़ा',
  Dakshineswar: 'दक्षिणेश्वर', Kolkata: 'कोलकाता', Dantewada: 'दंतेवाड़ा', Datia: 'दतिया', Deoghar: 'देवघर', Deshnoke: 'देशनोक', Bikaner: 'बीकानेर', Dongargarh: 'डोंगरगढ़', Rajnandgaon: 'राजनांदगाँव',
  Dwarka: 'द्वारका', 'Devbhumi Dwarka': 'देवभूमि द्वारका', Gandhinagar: 'गांधीनगर', Gangotri: 'गंगोत्री', Uttarkashi: 'उत्तरकाशी', Gaya: 'गया', Gokarna: 'गोकर्ण', 'Uttara Kannada': 'उत्तर कन्नड़',
  Guruvayur: 'गुरुवायूर', Thrissur: 'त्रिशूर', Haridwar: 'हरिद्वार', Jaipur: 'जयपुर', Jammu: 'जम्मू', Jawalamukhi: 'ज्वालामुखी', Jejuri: 'जेजुरी', Kailashpuri: 'कैलाशपुरी', Udaipur: 'उदयपुर',
  Kanchipuram: 'कांचीपुरम', Katra: 'कटरा', Reasi: 'रियासी', Kavlem: 'कवळे', Ponda: 'पोंडा', Kedarnath: 'केदारनाथ', Rudraprayag: 'रुद्रप्रयाग', Khatu: 'खाटू', Sikar: 'सीकर', Kolhapur: 'कोल्हापुर',
  Konark: 'कोणार्क', Puri: 'पुरी', Kurukshetra: 'कुरुक्षेत्र', Madurai: 'मदुरै', Maihar: 'मैहर', Manali: 'मनाली', Kullu: 'कुल्लू', Mandaphiya: 'मंडफिया', Chittorgarh: 'चित्तौड़गढ़', Mangeshi: 'मंगेशी',
  Mathura: 'मथुरा', Mayapur: 'मायापुर', Nadia: 'नदिया', Mehandipur: 'मेहंदीपुर', Dausa: 'दौसा', Mumbai: 'मुंबई', Murudeshwar: 'मुरुडेश्वर', 'Naina Devi': 'नैना देवी', Bilaspur: 'बिलासपुर',
  Nartiang: 'नार्तियांग', 'West Jaintia Hills': 'पश्चिम जयंतिया हिल्स', Nathdwara: 'नाथद्वारा', Rajsamand: 'राजसमंद', 'New Delhi': 'नई दिल्ली', 'Connaught Place': 'कनॉट प्लेस', 'East of Kailash': 'ईस्ट ऑफ़ कैलाश',
  'Nilachal Hill': 'नीलाचल पहाड़ी', Guwahati: 'गुवाहाटी', Omkareshwar: 'ओंकारेश्वर', Khandwa: 'खंडवा', Orchha: 'ओरछा', Niwari: 'निवाड़ी', Palani: 'पलनी', Dindigul: 'डिंडीगुल', Panchkula: 'पंचकूला',
  Pandharpur: 'पंढरपुर', Solapur: 'सोलापुर', Pavagadh: 'पावागढ़', Panchmahal: 'पंचमहल', 'Prabhas Patan': 'प्रभास पाटन', Pushkar: 'पुष्कर', Ajmer: 'अजमेर', Rajrappa: 'रजरप्पा', Ramgarh: 'रामगढ़',
  Rameswaram: 'रामेश्वरम', Ramanathapuram: 'रामनाथपुरम', Sabarimala: 'सबरीमला', Pathanamthitta: 'पत्तनमतिट्टा', Salasar: 'सालासर', Churu: 'चूरू', Secunderabad: 'सिकंदराबाद', Hyderabad: 'हैदराबाद',
  Shirdi: 'शिरडी', Ahilyanagar: 'अहिल्यानगर', Srikalahasti: 'श्रीकालहस्ती', Tirupati: 'तिरुपति', Srirangam: 'श्रीरंगम', Tiruchirappalli: 'तिरुचिरापल्ली', Srisailam: 'श्रीशैलम', Nandyal: 'नंद्याल',
  Subrahmanya: 'सुब्रह्मण्य', 'Dakshina Kannada': 'दक्षिण कन्नड़', Tarapith: 'तारापीठ', Birbhum: 'बीरभूम', Thanjavur: 'तंजावुर', Thiruvananthapuram: 'तिरुवनंतपुरम', Tirumala: 'तिरुमला',
  Tiruvannamalai: 'तिरुवन्नामलै', Trimbak: 'त्र्यंबक', Nashik: 'नासिक', Tuljapur: 'तुलजापुर', Dharashiv: 'धाराशिव', Gomati: 'गोमती', Udupi: 'उडुपी', Ujjain: 'उज्जैन', Varanasi: 'वाराणसी',
  Verul: 'वेरूळ', 'Chhatrapati Sambhajinagar': 'छत्रपति संभाजीनगर', Vijayawada: 'विजयवाड़ा', Vindhyachal: 'विंध्याचल', Mirzapur: 'मिर्ज़ापुर', Vrindavan: 'वृंदावन', Yadagirigutta: 'यादगिरिगुट्टा',
  'Yadadri Bhuvanagiri': 'यादाद्रि भुवनगिरि', Yamunotri: 'यमुनोत्री', 'near Nathu La': 'नाथुला के पास', 'East Sikkim': 'पूर्वी सिक्किम', 'near Rishikesh': 'ऋषिकेश के पास', 'Pauri Garhwal': 'पौड़ी गढ़वाल',
  'Achalgarh': 'अचलगढ़',
  'Alwar': 'अलवर',
  'Amer': 'आमेर',
  'Asotra': 'आसोतरा',
  'Balotra': 'बालोतरा',
  'Banswara': 'बांसवाड़ा',
  'Barmer': 'बाड़मेर',
  'Bundi': 'बूंदी',
  'Chaura Rasta': 'चौड़ा रास्ता',
  'Chauth ka Barwara': 'चौथ का बरवाड़ा',
  'Chittorgarh Fort': 'चित्तौड़गढ़ किला',
  'Deeg': 'डीग',
  'Diggi': 'डिग्गी',
  'Dilwara': 'दिलवाड़ा',
  'Dungarpur': 'डूंगरपुर',
  'Galta': 'गलता',
  'Garhbor': 'गढ़बोर',
  'Gogamedi': 'गोगामेड़ी',
  'Goth-Manglod': 'गोठ-मांगलोद',
  'Guru Shikhar': 'गुरु शिखर',
  'Hanumangarh': 'हनुमानगढ़',
  'Hathma': 'हाथमा',
  'Indergarh': 'इंद्रगढ़',
  'Jagat': 'जगत',
  'Jaipur district': 'जयपुर ज़िला',
  'Jaisalmer': 'जैसलमेर',
  'Jalore': 'जालोर',
  'Jasol': 'जसोल',
  'Jhunjhunu': 'झुंझुनूँ',
  'Jodhpur': 'जोधपुर',
  'Kaila Devi': 'कैला देवी',
  'Kaman': 'कामां',
  'Kankroli': 'कांकरोली',
  'Kansua': 'कंसुआ',
  'Karauli': 'करौली',
  'Keshoraipatan': 'केशोरायपाटन',
  'Kharnal': 'खरनाल',
  'Kolu': 'कोलू',
  'Kota': 'कोटा',
  'Lohargal': 'लोहार्गल',
  'Mehrangarh Fort': 'मेहरानगढ़ किला',
  'Mewanagar': 'मेवानगर',
  'Mount Abu': 'माउंट आबू',
  'Mukam': 'मुकाम',
  'Nagaur': 'नागौर',
  'Nagda': 'नागदा',
  'Nahargarh hills': 'नाहरगढ़ पहाड़ियाँ',
  'Nawatapura': 'नवाटापुरा',
  'Nokha': 'नोखा',
  'Osian': 'ओसियाँ',
  'Pali': 'पाली',
  'Patan Pol': 'पाटन पोल',
  'Phalodi': 'फलोदी',
  'Raiwasa': 'रैवासा',
  'Rajgarh': 'राजगढ़',
  'Ramdevra': 'रामदेवरा',
  'Ranakpur': 'रणकपुर',
  'Ratnagiri hill': 'रत्नागिरि पहाड़ी',
  'Rishabhdeo': 'ऋषभदेव',
  'Runicha': 'रुणिचा',
  'Sakrai': 'सकराय',
  'Sambhar': 'सांभर',
  'Sariska': 'सरिस्का',
  'Sawai Madhopur': 'सवाई माधोपुर',
  'Shri Mahavir Ji': 'श्री महावीर जी',
  'Sundha hill': 'सुंधा पहाड़ी',
  'Talwara': 'तलवाड़ा',
  'Tanot': 'तनोट',
  'Tonk': 'टोंक',
  'Udaipurwati': 'उदयपुरवाटी',
  'Vaishali Nagar': 'वैशाली नगर',
  'Ahmedabad': 'अहमदाबाद',
  'Aravalli': 'अरवल्ली',
  'Becharaji': 'बेचराजी',
  'Bhadra Fort': 'भद्र किला',
  'Bharuch': 'भरूच',
  'Bhavnagar': 'भावनगर',
  'Botad': 'बोटाद',
  'Chotila': 'चोटिला',
  'Gir Somnath': 'गिर सोमनाथ',
  'Girnar': 'गिरनार',
  'Junagadh': 'जूनागढ़',
  'Kalupur': 'कालूपुर',
  'Kavi Kamboi': 'कावी कंबोई',
  'Koliyak': 'कोळियाक',
  'Koteshwar': 'कोटेश्वर',
  'Kutch': 'कच्छ',
  'Mahudi': 'महुडी',
  'Mata no Madh': 'माता नो मढ़',
  'Mehsana': 'मेहसाणा',
  'Miyani': 'मियाणी',
  'Modhera': 'मोढेरा',
  'Narayan Sarovar': 'नारायण सरोवर',
  'Palitana': 'पालीताणा',
  'Patan': 'पाटन',
  'Porbandar': 'पोरबंदर',
  'Rajkot': 'राजकोट',
  'Rajpara': 'राजपरा',
  'Sarangpur': 'सारंगपुर',
  'Shamlaji': 'शामळाजी',
  'Siddhpur': 'सिद्धपुर',
  'Surendranagar': 'सुरेंद्रनगर',
  'Tarnetar': 'तरणेतर',
  'Unjha': 'ऊंझा',
  'Vadtal': 'वडताल',
  'Veraval': 'वेरावल',
  'Virpur': 'वीरपुर',
  'Agar Malwa': 'आगर मालवा',
  'Amarkantak': 'अमरकंटक',
  'Ankpat': 'अंकपात',
  'Anuppur': 'अनूपपुर',
  'Bhojpur': 'भोजपुर',
  'Chhatarpur': 'छतरपुर',
  'Chitrakoot': 'चित्रकूट',
  'Damoh': 'दमोह',
  'Dewas': 'देवास',
  'Gwalior': 'ग्वालियर',
  'Gwalior Fort': 'ग्वालियर किला',
  'Indore': 'इंदौर',
  'Khajrana': 'खजराना',
  'Khajuraho': 'खजुराहो',
  'Khargone': 'खरगोन',
  'Kundalpur': 'कुंडलपुर',
  'Maheshwar': 'महेश्वर',
  'Mandsaur': 'मंदसौर',
  'Nalkheda': 'नलखेड़ा',
  'Narmadapuram': 'नर्मदापुरम',
  'Pachmarhi': 'पचमढ़ी',
  'Raisen': 'रायसेन',
  'Ratangarh': 'रतनगढ़',
  'Salkanpur': 'सलकनपुर',
  'Satna': 'सतना',
  'Sehore': 'सीहोर',
  'Agra': 'आगरा',
  'Alopibagh': 'अलोपीबाग',
  'Bakshi ka Talab': 'बख्शी का तालाब',
  'Balrampur': 'बलरामपुर',
  'Barsana': 'बरसाना',
  'Bateshwar': 'बटेश्वर',
  'Behat': 'बेहट',
  'Gorakhpur': 'गोरखपुर',
  'Lucknow': 'लखनऊ',
  'Naimisharanya': 'नैमिषारण्य',
  'Prayagraj': 'प्रयागराज',
  'Ram ki Paidi': 'राम की पैड़ी',
  'Saharanpur': 'सहारनपुर',
  'Sitapur': 'सीतापुर',
  'Tulsipur': 'तुलसीपुर',
};
export const cityHi = (c: string) => c.replace(/[^,/()]+/g, (part) => { const k = part.trim(); const v = PLACE_HI[k]; return v ? part.replace(k, v) : part; });
