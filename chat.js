/* ============================================================
   JanNeta Assistant: free, offline, rule-based chatbot.
   Answers ONLY from verified data used on this site.
   Never recommends whom to vote for.
   ============================================================ */

const SOURCES = {
  rafiqAff: "https://www.myneta.info/uttarpradesh2022/candidate.php?candidate_id=410",
  meerutRes: "https://www.indiavotes.com/ac/summary/45739",
  govilAff: "https://myneta.info/LokSabha2024/candidate.php?candidate_id=1923",
  meerutLsRes: "https://timesofindia.indiatimes.com/city/lucknow/meerut-election-results-2024-uttar-pradesh-meerut-lok-sabha-election-poll-result-updates/articleshow/110644082.cms",
  dhaliwalAff: "https://www.myneta.info/punjab2022/index.php?action=show_candidates&constituency_id=27",
  phagwaraRes: "https://www.indiavotes.com/vidhan-sabha/punjab/2022/phagwara/",
  channiAff: "https://www.myneta.info/LokSabha2024/candidate.php?candidate_id=8738",
  jalandharRes: "https://www.indiavotes.com/lok-sabha/2024/punjab/jalandhar/",
  mplads: "https://mplads.gov.in/MPLADS/UploadedFiles/MPLADSGuidelines2016English_638.pdf"
};

const PEOPLE = {
  rafiq: {
    keys: ["rafiq", "ansari", "राफिक", "राफ़िक", "अंसारी"],
    role: "mla", seat: "meerut", party: "SP / समाजवादी पार्टी",
    hi: `राफ़िक़ अंसारी: मेरठ विधानसभा (UP) के विधायक (SP), 2022 से।
🗳️ वोट: 1,06,395 · वोट हिस्सा: 52.93% · जीत का अंतर: 26,065
📋 हलफ़नामा (स्व-घोषित): शिक्षा कक्षा 8 · पेशा व्यापार
💰 संपत्ति: ₹1,39,58,000 (≈1.4 करोड़) · देयताएँ: शून्य
⚖️ फ़ौजदारी: 1 घोषित मामला (IPC 307, 506, 147, 148, 149, 353: लंबित, दोषसिद्धि नहीं)`,
    en: `Rafiq Ansari: MLA, Meerut Assembly (UP), Samajwadi Party, since 2022.
🗳️ Votes: 1,06,395 · Share: 52.93% · Margin: 26,065
📋 Affidavit (self-declared): Education Class 8 · Profession: business
💰 Assets: ₹1,39,58,000 (~1.4 crore) · Liabilities: Nil
⚖️ Criminal: 1 declared case (IPC 307, 506, 147, 148, 149, 353: pending, not a conviction)`,
    src: SOURCES.rafiqAff
  },
  govil: {
    keys: ["govil", "गोविल", "अरुण"],
    role: "mp", seat: "meerut", party: "BJP / भारतीय जनता पार्टी",
    hi: `अरुण गोविल: मेरठ लोकसभा (UP) के सांसद (BJP), 2024 से।
🗳️ वोट: 5,46,469 · वोट हिस्सा: 46.21% · जीत का अंतर: 10,585
📋 हलफ़नामा: आयु 72 · शिक्षा स्नातक
💰 संपत्ति: ₹14,44,00,261 (≈14.4 करोड़) · देयताएँ: ₹14.6 लाख
⚖️ फ़ौजदारी: कोई घोषित मामला नहीं
ℹ️ वे टीवी 'रामायण' में भगवान राम की भूमिका के लिए प्रसिद्ध हैं (समाचार रिपोर्टें)।`,
    en: `Arun Govil: MP, Meerut Lok Sabha (UP), BJP, since 2024.
🗳️ Votes: 5,46,469 · Share: 46.21% · Margin: 10,585
📋 Affidavit: Age 72 · Education: Graduate
💰 Assets: ₹14,44,00,261 (~14.4 crore) · Liabilities: ₹14.6 lakh
⚖️ Criminal: no declared cases
ℹ️ He is famous for portraying Lord Ram in the TV series 'Ramayan' (news reports).`,
    src: SOURCES.govilAff
  },
  dhaliwal: {
    keys: ["dhaliwal", "ढालीवाल", "बलविंदर", "balwinder"],
    role: "mla", seat: "phagwara", party: "INC / भारतीय राष्ट्रीय कांग्रेस",
    hi: `बलविंदर सिंह ढालीवाल: फ़गवाड़ा (SC) विधानसभा, पंजाब के विधायक (INC), 2022 से।
🗳️ वोट: 37,217 · वोट हिस्सा: 29.32% · जीत का अंतर: 2,712
📋 हलफ़नामा: आयु 60 · शिक्षा स्नातकोत्तर · पूर्व IAS अधिकारी
💰 संपत्ति: ₹2,35,44,093 (≈2.35 करोड़) · देयताएँ: शून्य
⚖️ फ़ौजदारी: कोई घोषित मामला नहीं`,
    en: `Balwinder Singh Dhaliwal: MLA, Phagwara (SC) Assembly, Punjab, INC, since 2022.
🗳️ Votes: 37,217 · Share: 29.32% · Margin: 2,712
📋 Affidavit: Age 60 · Post Graduate · Former IAS officer
💰 Assets: ₹2,35,44,093 (~2.35 crore) · Liabilities: Nil
⚖️ Criminal: no declared cases`,
    src: SOURCES.dhaliwalAff
  },
  channi: {
    keys: ["channi", "चन्नी", "चरणजीत", "charanjit"],
    role: "mp", seat: "jalandhar", party: "INC / भारतीय राष्ट्रीय कांग्रेस",
    hi: `चरणजीत सिंह चन्नी: जलंधर (SC) लोकसभा, पंजाब के सांसद (INC), 2024 से।
🗳️ वोट: 3,90,053 · वोट हिस्सा: 39.62% · जीत का अंतर: 1,75,993 · मतदान 59.8%
📋 हलफ़नामा: आयु 61 · शिक्षा डॉक्टरेट · पेशा व्यवसाय · पंजाब के पूर्व मुख्यमंत्री
💰 संपत्ति: ₹10,21,19,804 (≈10.2 करोड़) · देयताएँ: ₹41.4 लाख
⚖️ फ़ौजदारी: कोई घोषित मामला नहीं`,
    en: `Charanjit Singh Channi: MP, Jalandhar (SC) Lok Sabha, Punjab, INC, since 2024.
🗳️ Votes: 3,90,053 · Share: 39.62% · Margin: 1,75,993 · Turnout 59.8%
📋 Affidavit: Age 61 · Doctorate · Business · Former Punjab CM
💰 Assets: ₹10,21,19,804 (~10.2 crore) · Liabilities: ₹41.4 lakh
⚖️ Criminal: no declared cases`,
    src: SOURCES.channiAff
  }
};

const SEATS = {
  meerut: { keys: ["meerut", "मेरठ"] },
  phagwara: { keys: ["phagwara", "फगवाड़ा", "फ़गवाड़ा"] },
  jalandhar: { keys: ["jalandhar", "जलंधर"] }
};

/* conversation memory: last constituency mentioned */
let lastSeat = null;

/* ---------- knowledge answers ---------- */
function pickPersonBySeatAndRole(seat, role) {
  for (const id in PEOPLE) {
    const p = PEOPLE[id];
    if ((p.seat === seat || (seat === "phagwara" && p.seat === "jalandhar" && role === "mp")) && p.role === role) return p;
  }
  return null;
}

const TOPICS = {
  mplads: {
    keys: ["mplads", "एमपीलैड्स", "सांसद निधि", "mp fund", "mp lad"],
    hi: `MPLADS (Members of Parliament Local Area Development Scheme):
• 1993 से चालू केंद्र की योजना: हर सांसद क्षेत्र को ₹5 करोड़/वर्ष।
• सांसद केवल काम की सिफ़ारिश करते हैं; काम ज़िला प्रशासन कराता है।
• 15% निधि SC-बहुल और 7.5% ST-बहुल क्षेत्रों के लिए अनिवार्य।`,
    en: `MPLADS (MP Local Area Development Scheme):
• Central scheme since 1993: ₹5 crore/year per MP constituency.
• MPs only recommend works; the district authority executes them.
• 15% must go to SC-population areas, 7.5% to ST areas.`,
    src: SOURCES.mplads
  },
  mlalad: {
    keys: ["mlalad", "एमएलएलैड", "विधायक निधि", "mla fund", "mla lad", "lad fund"],
    hi: `MLALAD: विधायक निधि:
• हर राज्य की अपनी योजना। उत्तर प्रदेश में हर विधायक को ₹5 करोड़/वर्ष (2022 से): यह राज्य की निधि है, MPLADS से अलग।
• पंजाब की विधायक निधि की आधिकारिक राशि इस डेमो में सत्यापित नहीं की जा सकी, इसलिए JanNeta ने कोई अंक नहीं दिखाया। झूठा डेटा दिखाने से बेहतर है खाली दिखाना। 🙂`,
    en: `MLALAD: MLA fund:
• Each state runs its own scheme. In Uttar Pradesh each MLA gets ₹5 crore/year (since 2022): state money, separate from MPLADS.
• Punjab's official MLA-fund amount could not be verified for this demo, so JanNeta shows no figure. Showing nothing beats showing wrong data. 🙂`,
    src: "https://timesofindia.indiatimes.com/city/lucknow/uttar-pradesh-mla-local-area-development-fund-increased-to-rs-5-crore-per-annum/articleshow/91928516.cms"
  },
  mlaVsMp: {
    keys: ["mla vs mp", "mla mp", "विधायक सांसद", "difference", "अंतर", "fark", "फर्क"],
    hi: `MLA बनाम MP: सरल अंतर:
• विधायक (MLA): राज्य विधानसभा में आपके क्षेत्र का प्रतिनिधि। राज्य के विषय: पुलिस, स्वास्थ्य, स्कूल, सड़क, बिजली: मुख्यतः राज्य सरकार की जवाबदेही।
• सांसद (MP): लोकसभा में प्रतिनिधि। केंद्र के विषय: रक्षा, रेलवे, राष्ट्रीय राजमार्ग, केंद्रीय योजनाएँ। सांसद क़ानून बनाते हैं और सरकार से सवाल पूछते हैं।
• दोनों के पास विकास निधि है (MLALAD/MPLADS): पर वे केवल सिफ़ारिश करते हैं, काम ज़िला प्रशासन कराता है।`,
    en: `MLA vs MP: simple difference:
• MLA represents your area in the state assembly. State subjects: police, health, schools, roads, electricity: are mainly the state government's responsibility.
• MP represents you in Parliament. Union subjects: defence, railways, national highways, central schemes. MPs make laws and question the government.
• Both have development funds (MLALAD/MPLADS): but they only recommend; the district authority executes.`
  },
  affidavit: {
    keys: ["affidavit", "हलफनामा", "हलफ़नामा"],
    hi: `हलफ़नामा क्या है?
हर उम्मीदवार को सुप्रीम कोर्ट के आदेश (2002-03) के अनुसार चुनाव आयोग को हलफ़नामा देना होता है: (1) फ़ौजदारी मामले, (2) संपत्ति व देयताएँ, (3) शिक्षा।
याद रखें: यह स्व-घोषणा है, और “घोषित मामला” का मतलब दोषसिद्धि नहीं।`,
    en: `What is an affidavit?
Supreme Court directions (2002-03) require every candidate to file an affidavit with the Election Commission: (1) criminal cases, (2) assets & liabilities, (3) education.
Remember: these are self-declarations, and a declared case is not a conviction.`
  },
  howToVote: {
    keys: ["how to vote", "वोट कैसे", "vote kaise", "register", "मतदाता सूची", "voter list", "1950"],
    hi: `वोट देने के चरण:
1️⃣ मतदाता सूची में नाम जाँचें: Voter Helpline ऐप या हेल्पलाइन 1950।
2️⃣ ECI की साइट/ऐप पर अपना बूथ और उम्मीदवारों की आधिकारिक जानकारी देखें।
3️⃣ चुनाव की तारीख़ पर EVM पर अपने उम्मीदवार को चुनें: मतदान गुप्त होता है।`,
    en: `How to vote:
1️⃣ Check your name in the voter list: Voter Helpline app or helpline 1950.
2️⃣ See your booth and official candidate details on ECI's site/app.
3️⃣ On polling day, choose your candidate on the EVM: voting is secret.`
  },
  mcc: {
    keys: ["mcc", "आचार संहिता", "aachar sanhita", "model code"],
    hi: `आचार संहिता (MCC) चुनाव की घोषणा के साथ लागू होती है:
• सत्तारूढ़ पार्टी सरकारी मशीनरी का दुरुपयोग या नई घोषणाएँ नहीं कर सकती।
• रिश्वत, भ्रामक प्रचार, जाति/धर्म के नाम पर वोट माँगना मना है।
• उल्लंघन की शिकायत ECI के cVIGIL ऐप से की जा सकती है।`,
    en: `The Model Code of Conduct (MCC) starts when elections are announced:
• The ruling party can't misuse official machinery or make new announcements.
• Bribes, misleading campaigns, and seeking votes by caste/religion are prohibited.
• Violations can be reported via ECI's cVIGIL app.`
  }
};

/* ---------- neutrality refusal ---------- */
const REFUSAL = {
  hi: `🤝 मैं किसी को वोट देने की सलाह नहीं दे सकता: यह JanNeta का सबसे पहला नियम है।
मैं आपको तथ्य दे सकता हूँ: संपत्ति, शिक्षा, फ़ौजदारी मामले, चुनाव इतिहास: ताकि निर्णय आप ख़ुद लें। पूछ कर देखिए: “मेरठ का विधायक कौन है?”`,
  en: `🤝 I can't advise whom to vote for: that's JanNeta's first rule.
I can give you facts: assets, education, criminal cases, election history: so the decision stays yours. Try asking: "Who is the MLA of Meerut?"`
};

const HELP = {
  hi: `मैं यह बता सकता हूँ:
• “मेरठ का विधायक/सांसद कौन है?”
• “चन्नी की संपत्ति कितनी है?”
• “फ़गवाड़ा का चुनाव इतिहास”
• “MPLADS क्या है?” · “MLA vs MP” · “वोट कैसे दें?”
मैं जो नहीं बताऊँगा: किसको वोट देना है। 🙂`,
  en: `I can tell you:
• "Who is the MLA/MP of Meerut?"
• "What are Channi's assets?"
• "Phagwara election history"
• "What is MPLADS?" · "MLA vs MP" · "How to vote?"
What I will never tell you: whom to vote for. 🙂`
};

const GREET = {
  hi: `नमस्ते! 🙏 मैं JanNeta सहायक हूँ। अपने नेताओं के बारे में स्रोत-सहित तथ्य पूछिए: पर वोट की सलाह मत माँगिएगा। 😊`,
  en: `Hello! 🙏 I'm the JanNeta assistant. Ask me sourced facts about your representatives: just don't ask me for voting advice. 😊`
};

const FALLBACK = {
  hi: `ऑफ़लाइन मोड में मैं इन्हीं विषयों पर बता सकता हूँ: विधायक/सांसद, चुनाव नतीजे व इतिहास, हलफ़नामा, MPLADS/MLALAD, और संविधान/मौलिक अधिकार (जैसे अनुच्छेद 21)। लाइव साइट पर DeepSeek हर सवाल का जवाब देता है।`,
  en: `In offline mode I can help with: MLAs/MPs, election results and history, affidavits, MPLADS/MLALAD, and the Constitution/fundamental rights (like Article 21). On the live site, DeepSeek answers every question.`
};

/* ---------- election history ---------- */
const HISTORY = {
  meerut: {
    hi: `मेरठ विधानसभा: विजेता: 2022 राफ़िक़ अंसारी (SP) · 2017 राफ़िक़ अंसारी (SP) · 2012 डॉ. लक्ष्मीकांत बाजपेयी (BJP) · 2007 हाजी याक़ूब (UPUDF) · 2002 और 1996, 1989 लक्ष्मीकांत बाजपेयी (BJP) · 1985 जय नारायण शर्मा (INC) · 1980 व 1977 मंज़ूर अहमद (INC)।\nमेरठ लोकसभा: 2024 अरुण गोविल (BJP) · 2019 व 2014 राजेंद्र अग्रवाल (BJP)।`,
    en: `Meerut Assembly: winners: 2022 Rafiq Ansari (SP) · 2017 Rafiq Ansari (SP) · 2012 Dr. Laxmikant Bajpai (BJP) · 2007 Haji Yaqub (UPUDF) · 2002/1996/1989 Laxmikant Bajpai (BJP) · 1985 Jai Narain Sharma (INC) · 1980 & 1977 Manzoor Ahmad (INC).\nMeerut Lok Sabha: 2024 Arun Govil (BJP) · 2019 & 2014 Rajendra Agarwal (BJP).`,
    src: SOURCES.meerutRes
  },
  phagwara: {
    hi: `फ़गवाड़ा विधानसभा: विजेता: 2022 बलविंदर सिंह ढालीवाल (INC) · 2019 उपचुनाव ढालीवाल (INC) · 2017 व 2012 सोम प्रकाश (BJP)।\nजलंधर लोकसभा: 2024 चरणजीत सिंह चन्नी (INC) · 2019 व 2014 संतोख सिंह चौधरी (INC) · 2009 मोहिंदर सिंह कायपी (INC)।`,
    en: `Phagwara Assembly: winners: 2022 Balwinder Singh Dhaliwal (INC) · 2019 bypoll Dhaliwal (INC) · 2017 & 2012 Som Parkash (BJP).\nJalandhar Lok Sabha: 2024 Charanjit Singh Channi (INC) · 2019 & 2014 Santokh Singh Chaudhary (INC) · 2009 Mohinder Singh Kaypee (INC).`,
    src: SOURCES.phagwaraRes
  }
};


/* ---------- general civics encyclopedia (offline) ---------- */
const CIVICS = {
  righttolife: {
    keys: ["right to life", "article 21", "अनुच्छेद 21", "जीवन का अधिकार", "जीने का अधिकार"],
    hi: "अनुच्छेद 21 (भारतीय संविधान): \"किसी भी व्यक्ति को उसके जीवन या व्यक्तिगत स्वतंत्रता से वंचित नहीं किया जाएगा, सिवाय कानून द्वारा स्थापित प्रक्रिया के।\" यह सबसे व्यापक मौलिक अधिकार है; सुप्रीम कोर्ट ने इसमें गरिमा से जीने, निजता, स्वास्थ्य और स्वच्छ पर्यावरण जैसे अधिकार भी शामिल किए हैं।",
    en: "Article 21 of the Indian Constitution says no person shall be deprived of his life or personal liberty except according to procedure established by law. It is the widest fundamental right; the Supreme Court has read into it the rights to live with dignity, privacy, health and a clean environment."
  },
  fundamentalrights: {
    keys: ["fundamental rights", "मौलिक अधिकार", "fundamental right"],
    hi: "संविधान के भाग III (अनुच्छेद 14-32) में 6 मौलिक अधिकार हैं: समानता का अधिकार, स्वतंत्रता का अधिकार, शोषण के विरुद्ध अधिकार, धार्मिक स्वतंत्रता का अधिकार, संस्कृति व शिक्षा के अधिकार, और संवैधानिक उपचारों का अधिकार (अनुच्छेद 32)।",
    en: "Part III of the Constitution (Articles 14-32) gives six fundamental rights: equality, freedom, against exploitation, freedom of religion, cultural and educational rights, and constitutional remedies (Article 32)."
  },
  rte: {
    keys: ["right to education", "शिक्षा का अधिकार", "article 21a", "21a"],
    hi: "अनुच्छेद 21A: 6 से 14 वर्ष के हर बच्चे को मुफ़्त और अनिवार्य शिक्षा का अधिकार है (2002 में जोड़ा गया, RTE कानून 2009 से लागू)।",
    en: "Article 21A gives every child aged 6 to 14 the right to free and compulsory education (added in 2002, implemented through the RTE Act 2009)."
  },
  rti: {
    keys: ["rti", "right to information", "सूचना का अधिकार"],
    hi: "सूचना का अधिकार अधिनियम (RTI), 2005: कोई भी नागरिक सरकारी विभाग से जानकारी माँग सकता है। छोटा सा आवेदन शुल्क देकर जन सूचना अधिकारी (PIO) से सवाल पूछे जाते हैं, जो आमतौर पर 30 दिनों में जवाब देते हैं।",
    en: "The Right to Information Act, 2005 lets any citizen ask questions and seek records from public authorities. You file a small application to the Public Information Officer, who must usually reply within 30 days."
  },
  article14: {
    keys: ["article 14", "अनुच्छेद 14", "समानता का अधिकार", "equality before law"],
    hi: "अनुच्छेद 14: कानून के समक्ष समानता। राज्य किसी भी व्यक्ति को कानून के समान संरक्षण से वंचित नहीं कर सकता।",
    en: "Article 14: equality before law. The state cannot deny any person equality before the law or equal protection of the laws."
  },
  article19: {
    keys: ["article 19", "अनुच्छेद 19", "बोलने की स्वतंत्रता", "freedom of speech", "अभिव्यक्ति"],
    hi: "अनुच्छेद 19: बोलने और अभिव्यक्ति की स्वतंत्रता, शांतिपूर्वक सभा, संघ बनाने, freely घूमने, कहीं भी रहने और पेशा करने की स्वतंत्रता (उचित प्रतिबंधों के साथ)।",
    en: "Article 19 protects freedom of speech and expression, peaceful assembly, association, movement, residence and profession, subject to reasonable restrictions."
  },
  article32: {
    keys: ["article 32", "अनुच्छेद 32", "संवैधानिक उपचार", "constitutional remedies"],
    hi: "अनुच्छेद 32: मौलिक अधिकारों के उल्लंघन पर सीधे सुप्रीम कोर्ट जाने का अधिकार। डॉ. आंबेडकर ने इसे संविधान की \"आत्मा\" कहा था।",
    en: "Article 32 gives the right to move the Supreme Court directly when fundamental rights are violated. Dr. Ambedkar called it the very soul of the Constitution."
  },
  constitution: {
    keys: ["constitution", "संविधान", "samvidhan", "संविधान कब"],
    hi: "भारतीय संविधान 26 नवंबर 1949 को अपनाया गया और 26 जनवरी 1950 से लागू हुआ। डॉ. भीमराव आंबेडकर प्रारूप समिति के अध्यक्ष थे। यह दुनिया का सबसे लंबा लिखित संविधान है।",
    en: "The Indian Constitution was adopted on 26 November 1949 and came into force on 26 January 1950. Dr. B. R. Ambedkar chaired the drafting committee. It is the longest written constitution in the world."
  },
  preamble: {
    keys: ["preamble", "प्रस्तावना"],
    hi: "प्रस्तावना भारत को संप्रभु, समाजवादी, पंथनिरपेक्ष, लोकतांत्रिक गणराज्य घोषित करती है और सभी नागरिकों के लिए न्याय, स्वतंत्रता, समता और बंधुता का संकल्प लेती है।",
    en: "The Preamble declares India a sovereign, socialist, secular, democratic republic and pledges justice, liberty, equality and fraternity for all citizens."
  },
  president: {
    keys: ["president", "राष्ट्रपति"],
    hi: "राष्ट्रपति भारत के प्रथम नागरिक और राज्य के प्रमुख हैं। उनका चुनाव सांसदों और विधायकों की एक निर्वाचक मंडली द्वारा होता है, कार्यकाल 5 वर्ष का होता है।",
    en: "The President is the head of state and first citizen of India, elected by an electoral college of MPs and MLAs for a five-year term."
  },
  primeminister: {
    keys: ["prime minister", "प्रधानमंत्री", "प्रधान मंत्री"],
    hi: "प्रधानमंत्री सरकार के प्रमुख होते हैं और लोकसभा में बहुमत दल/गठबंधन के नेता होते हैं। वे मंत्रिपरिषद का नेतृत्व करते हैं और नीतियाँ चलाते हैं।",
    en: "The Prime Minister is the head of government, the leader of the majority in the Lok Sabha, and leads the Council of Ministers."
  },
  parliament: {
    keys: ["parliament", "संसद क्या", "लोकसभा राज्यसभा", "lok sabha rajya sabha"],
    hi: "संसद तीन भागों से बनती है: राष्ट्रपति, लोकसभा (चुने हुए 543 सांसद) और राज्यसभा (अधिकतम 250 सदस्य)। कानून दोनों सदनों से पास होकर राष्ट्रपति की मंजूरी के बाद बनता है।",
    en: "Parliament has three parts: the President, the Lok Sabha (543 elected members) and the Rajya Sabha (up to 250 members). A bill becomes law after passing both Houses and receiving the President's assent."
  },
  supremecourt: {
    keys: ["supreme court", "सुप्रीम कोर्ट", "उच्चतम न्यायालय"],
    hi: "सुप्रीम कोर्ट भारत का सर्वोच्च न्यायालय है, जो दिल्ली में स्थित है। यह संविधान का संरक्षक है और इसके फैसले पूरे देश में मान्य होते हैं।",
    en: "The Supreme Court is India's highest court, seated in Delhi. It is the guardian of the Constitution and its decisions bind the whole country."
  },
  electioncommission: {
    keys: ["election commission", "चुनाव आयोग", "eci kya", "election commission kya"],
    hi: "चुनाव आयोग (अनुच्छेद 324) एक स्वतंत्र संवैधानिक संस्था है जो भारत के सभी चुनाव निष्पक्ष रूप से कराती है: पार्टी-चिह्न, आदर्श आचार संहिता, मतदाता सूची और नतीजे, सब इसी के अधीन।",
    en: "The Election Commission (Article 324) is an independent constitutional body that conducts all elections in India fairly: symbols, the Model Code of Conduct, voter lists and results all come under it."
  },
  democracy: {
    keys: ["democracy", "लोकतंत्र क्या", "democracy kya"],
    hi: "लोकतंत्र सरकार का वह रूप है जिसमें सत्ता जनता के हाथ में होती है: \"जनता का, जनता द्वारा, जनता के लिए शासन\"। भारत दुनिया का सबसे बड़ा लोकतंत्र है, जहाँ नियमित, स्वतंत्र और निष्पक्ष चुनाव होते हैं।",
    en: "Democracy is government \"of the people, by the people, for the people\": power belongs to the citizens, exercised through free and fair elections. India is the world's largest democracy."
  },
  duties: {
    keys: ["fundamental duties", "मौलिक कर्तव्य"],
    hi: "मौलिक कर्तव्य (अनुच्छेद 51A): संविधान की 42वीं संशोधन (1976) से जोड़े गए 11 कर्तव्य, जैसे संविधान का सम्मान, पर्यावरण की रक्षा, और सार्वजनिक संपत्ति की सुरक्षा।",
    en: "Fundamental Duties (Article 51A): eleven duties added by the 42nd Amendment (1976), such as respecting the Constitution, protecting the environment and safeguarding public property."
  },
  nota: {
    keys: ["nota", "नोटा", "none of the above"],
    hi: "NOTA (इनमें से कोई नहीं): 2013 से सुप्रीम कोर्ट के आदेश पर ईवीएम में यह विकल्प है, जिससे मतदाता सभी उम्मीदवारों को नकार सकते हैं।",
    en: "NOTA (None of the Above): since a 2013 Supreme Court direction, EVMs carry this option so voters can reject all candidates."
  },
  votingage: {
    keys: ["voting age", "वोट की उम्र", "मतदान आयु", "minimum age voting"],
    hi: "भारत में वोट देने की न्यूनतम आयु 18 वर्ष है (1988 के 61वें संविधान संशोधन से, पहले यह 21 वर्ष थी)।",
    en: "The minimum voting age in India is 18 (set by the 61st Amendment, 1988; earlier it was 21)."
  },
  pil: {
    keys: ["pil", "जनहित याचिका", "public interest litigation"],
    hi: "जनहित याचिका (PIL): कोई भी नागरिक जनहित के मुद्दे पर सुप्रीम कोर्ट या हाई कोर्ट में याचिका डाल सकता है; यह अदालतों तक पहुँच आसान बनाने का ज़रिया है।",
    en: "Public Interest Litigation (PIL): any citizen can approach the Supreme Court or a High Court on a matter of public interest; it widens access to justice."
  },
  governorcm: {
    keys: ["governor", "राज्यपाल", "chief minister", "मुख्यमंत्री"],
    hi: "राज्यपाल राज्य का नाममात्र प्रमुख है, जिसकी नियुक्ति राष्ट्रपति करते हैं। मुख्यमंत्री राज्य सरकार का असली प्रमुख है, जो विधानसभा में बहुमत दल का नेता होता है।",
    en: "The Governor is the nominal head of a state, appointed by the President. The Chief Minister is the real head of the state government, leading the majority party in the assembly."
  }
};

/* ============================================================
   Matching engine
   ============================================================ */
function hasAny(q, arr) { return arr.some(k => q.includes(k)); }
function isHindi(q) { return /[\u0900-\u097F]/.test(q); }

function answer(raw) {
  const q = raw.toLowerCase().replace(/[?!।,.]/g, " ").trim();
  const hi = isHindi(raw);
  const t = hi ? "hi" : "en";

  /* 1) persuasion / prediction: hard refusal */
  if (hasAny(q, ["kisko vote", "kise vote", "kis ko vote", "whom to vote", "who to vote", "किसको वोट", "किसे वोट",
                 "vote kis", "best candidate", "kaun jeetega", "कौन जीतेगा", "who will win", "predict", "should i vote"])) {
    return { text: REFUSAL[t] };
  }

  /* 2) greetings / help / thanks / what is JanNeta */
  if (hasAny(q, ["hello", "hi ", "namaste", "नमस्ते", "hey"]) || q === "hi") return { text: GREET[t] };
  if (hasAny(q, ["janneta kya", "janneta क्या", "जाननेता क्या", "what is janneta", "jan neta", "आप क्या हो", "tum kya ho", "what are you"])) {
    return { text: hi
      ? "JanNeta (जाननेता) एक voter-education वेबसाइट है: आपके विधायक, सांसद, चुनाव इतिहास, हलफ़नामा और विकास निधि: सब स्रोत-सहित, सरल भाषा में। हम कभी वोट की सलाह नहीं देते। 🙂"
      : "JanNeta is a voter-education website: your MLA, MP, election history, affidavits and development funds: all with sources, in plain language. We never give voting advice. 🙂" };
  }
  if (hasAny(q, ["help", "मदद", "क्या पूछ", "kya pooch", "what can you"])) return { text: HELP[t] };
  if (hasAny(q, ["thank", "धन्यवाद", "shukriya", "शुक्रिया"])) return { text: hi ? "आपका स्वागत है! 🙏" : "You're welcome! 🙏" };

  /* 3) person by name */
  for (const id in PEOPLE) {
    if (hasAny(q, PEOPLE[id].keys)) {
      const p = PEOPLE[id];
      return { text: p[t], src: p.src };
    }
  }

  /* 4) seat + role */
  let seat = null;
  for (const s in SEATS) { if (hasAny(q, SEATS[s].keys)) { seat = s; break; } }
  const wantsMla = hasAny(q, ["mla", "विधायक", "vidhayak"]);
  const wantsMp = hasAny(q, ["mp", "सांसद", "sansad", "sangsad"]);
  if (seat) lastSeat = seat;
  else if ((wantsMla || wantsMp) && lastSeat) seat = lastSeat; /* use memory */
  if (seat === "jalandhar" && !wantsMp && !wantsMla) {
    const p = PEOPLE.channi; return { text: p[t], src: p.src };
  }
  if (seat && (wantsMla || wantsMp)) {
    const role = wantsMp ? "mp" : "mla";
    const p = pickPersonBySeatAndRole(seat, role);
    if (p) return { text: p[t], src: p.src };
    if (seat === "phagwara" && role === "mp") {
      const p = PEOPLE.channi; return { text: p[t], src: p.src };
    }
  }
  /* "mere area ka mla" etc. without seat name */
  if (!seat && (wantsMla || wantsMp)) {
    return { text: hi ? "किस क्षेत्र के बारे में पूछ रहे हैं: मेरठ या फ़गवाड़ा/जलंधर?" : "Which area do you mean: Meerut or Phagwara/Jalandhar?" };
  }

  /* 5) seat history */
  if (seat && hasAny(q, ["history", "इतिहास", "winners", "past", "पुराने", "1977", "2017"])) {
    const key = (seat === "meerut") ? "meerut" : "phagwara";
    return { text: HISTORY[key][t], src: HISTORY[key].src };
  }

  /* 6) seat + attribute (assets, cases, margin…) */
  if (seat) {
    const p = (seat === "meerut" && wantsMp) ? PEOPLE.govil
            : (seat === "meerut") ? PEOPLE.rafiq
            : (seat === "jalandhar") ? PEOPLE.channi
            : PEOPLE.dhaliwal;
    if (hasAny(q, ["asset", "संपत्ति", "sampatti", "paisa", "पैसा", "net worth", "wealth", "करोड़पति"])) {
      return { text: p[t], src: p.src };
    }
    if (hasAny(q, ["criminal", "case", "केस", "फौजदारी", "crime", "आपराधिक"])) return { text: p[t], src: p.src };
    if (hasAny(q, ["margin", "अंतर", "votes", "वोट", "result", "नतीजा"])) return { text: p[t], src: p.src };
    if (hasAny(q, ["education", "शिक्षा", "qualification", "degree"])) return { text: p[t], src: p.src };
    /* generic seat question → show both */
    const both = (seat === "meerut") ? [PEOPLE.rafiq, PEOPLE.govil] : [PEOPLE.dhaliwal, PEOPLE.channi];
    return { text: both.map(x => x[t]).join("\n\n"), src: both[0].src };
  }

  /* 7) topics */
  for (const id in TOPICS) {
    if (hasAny(q, TOPICS[id].keys)) {
      const a = TOPICS[id];
      if (id === "mlaVsMp" && !hasAny(q, ["mp", "सांसद", "mla", "विधायक", "difference", "अंतर", "fark", "फर्क"])) continue;
      return { text: a[t], src: a.src };
    }
  }

  /* 7.5) general civics encyclopedia (offline) */
  for (const id in CIVICS) {
    if (hasAny(q, CIVICS[id].keys)) return { text: CIVICS[id][t] };
  }

  /* 8) fallback */
  return { text: FALLBACK[t] };
}

/* ============================================================
   Chat UI wiring v4: FULL chatbot powered by Puter.js + DeepSeek
   (free, no API key). Streams answers for ANY question, stays
   neutral, and falls back to the offline knowledge base when
   there is no network.
   ============================================================ */

/* ---------- Load Puter.js (free AI runtime) ---------- */
(function loadPuter() {
  if (window.puter) return;
  var s = document.createElement("script");
  s.src = "https://js.puter.com/v2/";
  s.async = true;
  document.head.appendChild(s);
})();

const DEEPSEEK_MODEL = "deepseek-chat";
const SYSTEM_PROMPT =
  "You are JanNeta Assistant, a friendly, neutral voter-education chatbot for India, " +
  "focused on Uttar Pradesh and Punjab. You answer ANY question helpfully and accurately in the user's language (Hindi or English). " +
  "ABSOLUTE RULES you must never break: " +
  "(1) NEVER recommend, rank, predict, or tell anyone whom to vote for, and never favor any candidate or party. If asked, politely refuse and offer neutral facts instead. " +
  "(2) Never invent election numbers, assets, or criminal cases. If unsure, say the figure needs verification on official sources such as the Election Commission of India, MyNeta, or PRS. " +
  "(3) Be concise, warm and factual. Use plain language. " +
  "(4) When talking about declared criminal cases, remind that a declared/pending case is not a conviction.";

let chatHistory = [{ role: "system", content: SYSTEM_PROMPT }];
let offlineNotified = false;

function resetConversation() {
  chatHistory = [{ role: "system", content: SYSTEM_PROMPT }];
}

/* ---------- Extract text from any Puter response shape ---------- */
function extractText(resp) {
  if (resp == null) return "";
  if (typeof resp === "string") return resp;
  if (typeof resp.text === "string") return resp.text;
  if (typeof resp.content === "string") return resp.content;
  if (resp.message && typeof resp.message.content === "string") return resp.message.content;
  if (resp.message && Array.isArray(resp.message.content)) {
    return resp.message.content.map(function (p) { return p && p.text ? p.text : ""; }).join("");
  }
  if (Array.isArray(resp)) {
    return resp.map(function (p) { return p && p.text ? p.text : ""; }).join("");
  }
  try { return JSON.stringify(resp); } catch (e) { return ""; }
}

/* ---------- Call DeepSeek through Puter.js ---------- */
async function askDeepSeekStream(messages, onText) {
  const resp = await puter.ai.chat(messages, { model: DEEPSEEK_MODEL, stream: true });
  let acc = "";
  for await (const part of resp) {
    const t = (part && (part.text || (part.delta && part.delta.content))) || "";
    if (t) { acc += t; onText(acc); }
  }
  return acc;
}
async function askDeepSeekOnce(messages) {
  const resp = await puter.ai.chat(messages, { model: DEEPSEEK_MODEL });
  return extractText(resp);
}

document.addEventListener("DOMContentLoaded", function () {
  const fab = document.getElementById("chatFab");
  const panel = document.getElementById("chatPanel");
  if (!fab || !panel) return;
  const body = panel.querySelector(".chat-body");
  const input = panel.querySelector(".chat-input input");
  const sendBtn = panel.querySelector(".chat-input button");
  const closeBtn = panel.querySelector(".chat-close");

  /* AI badge + reset button in header */
  const badge = document.createElement("span");
  badge.className = "ai-badge"; badge.textContent = "DeepSeek";
  panel.querySelector(".chat-head b").appendChild(badge);

  const resetBtn = document.createElement("button");
  resetBtn.className = "chat-close"; resetBtn.style.marginLeft = "8px";
  resetBtn.setAttribute("aria-label", "Reset chat"); resetBtn.textContent = "↺";
  closeBtn.parentNode.insertBefore(resetBtn, closeBtn);
  resetBtn.addEventListener("click", function () {
    resetConversation();
    body.innerHTML = "";
    streamBot(document.body.getAttribute("data-lang") === "hi"
      ? "नई चैट शुरू! 🙏 अब आप मुझसे कुछ भी पूछ सकते हैं। मैं तथ्य दूँगा, वोट की सलाह कभी नहीं।"
      : "Fresh chat started! 🙏 Ask me anything now. I give facts, never voting advice.");
  });

  /* settings: choose model / test connection */
  const gear = document.createElement("button");
  gear.className = "chat-close"; gear.style.marginLeft = "8px";
  gear.setAttribute("aria-label", "Chat settings"); gear.textContent = "⚙";
  closeBtn.parentNode.insertBefore(gear, resetBtn);
  const settings = document.createElement("div");
  settings.className = "chat-settings";
  settings.innerHTML =
    '<b>AI इंजन</b><br>' +
    'यह चैटबॉट <b>Puter.js</b> के ज़रिए <b>DeepSeek</b> मॉडल इस्तेमाल करता है, बिल्कुल मुफ़्त और बिना किसी API key के। ' +
    'नेटवर्क न होने पर यह ऑफ़लाइन ज्ञान से जवाब देता है।' +
    '<div class="row"><button class="qchip" id="testConn" type="button">कनेक्शन जाँचें</button>' +
    '<span id="connStatus" style="color:var(--muted)"></span></div>';
  panel.querySelector(".chat-input").parentNode.insertBefore(settings, panel.querySelector(".chips-row"));
  gear.addEventListener("click", function () { settings.classList.toggle("open"); });
  document.getElementById("testConn").addEventListener("click", async function () {
    const st = document.getElementById("connStatus");
    st.textContent = "जाँच हो रही है…";
    try {
      if (!window.puter || !puter.ai) throw new Error("Puter लोड नहीं हुआ");
      const out = await askDeepSeekOnce([{ role: "user", content: "Reply with the single word: ready" }]);
      st.textContent = out ? "✅ DeepSeek जुड़ गया" : "✅ जुड़ गया";
    } catch (e) {
      st.textContent = "⚠️ नेटवर्क नहीं: ऑफ़लाइन मोड";
    }
  });

  /* open/close */
  fab.addEventListener("click", function () {
    panel.classList.toggle("open");
    if (panel.classList.contains("open") && body.children.length === 0) {
      streamBot(document.body.getAttribute("data-lang") === "hi" ? GREET.hi : GREET.en);
    }
    if (window.anime) anime({ targets: panel, scale: [0.96, 1], opacity: [0, 1], duration: 240, easing: "easeOutCubic" });
  });
  closeBtn.addEventListener("click", function () { panel.classList.remove("open"); });

  function escapeHtml(s) { return (s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  /* bot bubble that streams text */
  function newBotBubble() {
    const div = document.createElement("div");
    div.className = "msg bot";
    body.appendChild(div);
    return div;
  }
  function streamBot(text, src) {
    const div = newBotBubble();
    let i = 0;
    const speed = Math.max(5, Math.min(16, Math.floor(1800 / Math.max(text.length, 1))));
    (function tick() {
      i = Math.min(text.length, i + 2);
      div.textContent = text.slice(0, i);
      body.scrollTop = body.scrollHeight;
      if (i < text.length) setTimeout(tick, speed);
      else finishMsg(div, src);
    })();
  }
  function finishMsg(div, src) {
    if (src) {
      const s = document.createElement("span");
      s.className = "msrc";
      s.innerHTML = '📎 <a href="' + src + '" target="_blank" rel="noopener">स्रोत देखें · See source ↗</a>';
      div.appendChild(s);
    }
    body.scrollTop = body.scrollHeight;
  }
  function userSay(text) {
    const div = document.createElement("div");
    div.className = "msg user"; div.textContent = text;
    body.appendChild(div); body.scrollTop = body.scrollHeight;
  }
  function showTyping() {
    const t = document.createElement("div");
    t.className = "typing"; t.innerHTML = "<i></i><i></i><i></i>";
    body.appendChild(t); body.scrollTop = body.scrollHeight;
    return t;
  }

  /* main handler: DeepSeek first, offline fallback */
  async function handle(text) {
    if (!text.trim()) return;
    userSay(text);
    chatHistory.push({ role: "user", content: text });
    if (chatHistory.length > 18) chatHistory.splice(1, chatHistory.length - 18); /* keep system + recent */

    const canAI = window.puter && puter.ai && typeof puter.ai.chat === "function";
    if (canAI) {
      const typing = showTyping();
      const div = newBotBubble();
      div.style.display = "none";
      let started = false;
      try {
        const finalText = await askDeepSeekStream(chatHistory.slice(), function (acc) {
          if (!started) { typing.remove(); div.style.display = "block"; started = true; }
          div.textContent = acc; body.scrollTop = body.scrollHeight;
        });
        if (!started) { typing.remove(); div.style.display = "block"; }
        if (!finalText) { div.textContent = "…"; }
        chatHistory.push({ role: "assistant", content: finalText || "" });
        finishMsg(div, null);
        return;
      } catch (e) {
        try {
          const out = await askDeepSeekOnce(chatHistory.slice());
          if (!started) { typing.remove(); div.style.display = "block"; }
          div.textContent = out || "";
          chatHistory.push({ role: "assistant", content: out || "" });
          finishMsg(div, null);
          return;
        } catch (e2) {
          typing.remove(); div.remove();
          /* fall through to offline */
        }
      }
    }

    /* offline rule-based fallback */
    if (!offlineNotified) {
      offlineNotified = true;
      botSayInstant("ℹ️ अभी ऑफ़लाइन मोड: DeepSeek से कनेक्शन नहीं मिला। संविधान, लोकतंत्र और चुनाव से जुड़े सवाल पूछिए। लाइव साइट पर मैं हर सवाल का जवाब दे पाऊँगा।");
    }
    const t = showTyping();
    setTimeout(function () {
      t.remove();
      const res = answer(text);
      streamBot(res.text, res.src);
      chatHistory.push({ role: "assistant", content: res.text });
    }, 480 + Math.random() * 300);
  }

  sendBtn.addEventListener("click", function () { handle(input.value); input.value = ""; });
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") { handle(input.value); input.value = ""; } });
  panel.querySelectorAll(".qchip").forEach(function (ch) {
    ch.addEventListener("click", function () { handle(ch.getAttribute("data-q")); });
  });
});
